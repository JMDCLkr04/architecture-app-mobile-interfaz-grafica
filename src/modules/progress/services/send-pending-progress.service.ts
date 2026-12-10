import type { Session } from '@/lib/session';
import type { PendingProgress, ProgressOutbox } from '@/modules/progress/interfaces/pending-progress.interface';
import type { CreateProgressPayload } from '@/modules/progress/interfaces/progress-payload.interface';
import { isTemporarySendFailure } from '@/modules/progress/utils/is-temporary-send-failure';

export interface SendPendingResult {
  sentCount: number;
  failedCount: number;
}

type SendOutcome = 'sent' | 'failed' | 'retry-later';

interface SendPendingDependencies {
  outbox: Pick<ProgressOutbox, 'listPending' | 'markFailed' | 'remove'>;
  send: (projectId: string, payload: CreateProgressPayload, photoUris: string[]) => Promise<unknown>;
  deletePhotos: (folderName: string) => void;
  getSession: () => Session | null;
  isSameSession: (session: Session) => boolean;
}

const NOTHING_SENT: SendPendingResult = { sentCount: 0, failedCount: 0 };

// Envía la cola en orden. Si se llama mientras ya está enviando, devuelve el mismo envío.
export function createSendPendingProgress(dependencies: SendPendingDependencies) {
  let running: Promise<SendPendingResult> | undefined;

  return function sendPendingProgress(): Promise<SendPendingResult> {
    running ??= sendAll(dependencies)
      // Un fallo leyendo la cola no debe romper la app: el próximo disparador lo vuelve a intentar.
      .catch(() => NOTHING_SENT)
      .finally(() => {
        running = undefined;
      });
    return running;
  };
}

async function sendAll(dependencies: SendPendingDependencies): Promise<SendPendingResult> {
  const { outbox, getSession, isSameSession } = dependencies;
  const session = getSession();
  if (!session) return NOTHING_SENT;

  const result = { ...NOTHING_SENT };
  for (const entry of await outbox.listPending(session.userId)) {
    // Cada envío usa el token actual: si cambió la cuenta, el avance no se manda con otra sesión.
    if (!isSameSession(session)) break;

    const outcome = await sendOne(dependencies, entry);
    if (outcome === 'retry-later') break;
    if (outcome === 'sent') result.sentCount += 1;
    if (outcome === 'failed') result.failedCount += 1;
  }
  return result;
}

async function sendOne(
  { outbox, send, deletePhotos }: SendPendingDependencies,
  entry: PendingProgress,
): Promise<SendOutcome> {
  try {
    await send(entry.projectId, entry.payload, entry.photoUris);
  } catch (error) {
    if (isTemporarySendFailure(error)) return 'retry-later';
    await outbox.markFailed(entry.id, error instanceof Error ? error.message : String(error));
    return 'failed';
  }

  await outbox.remove(entry.id);
  deletePhotos(entry.id);
  return 'sent';
}
