import { deletePhotoFolder } from '@/lib/media/photo-folder';
import { isSameSession, useSessionStore } from '@/lib/session';
import { createProgressAction } from '@/modules/progress/actions/create-progress.action';
import type { PendingProgress } from '@/modules/progress/interfaces/pending-progress.interface';
import { progressOutboxRepository } from '@/modules/progress/repositories/progress-outbox.repository';
import { isTemporarySendFailure } from '@/modules/progress/utils/is-temporary-send-failure';

export interface SendPendingResult {
  sentCount: number;
  failedCount: number;
}

type SendOutcome = 'sent' | 'failed' | 'retry-later';

const NOTHING_SENT: SendPendingResult = { sentCount: 0, failedCount: 0 };

// La cola se envía desde varios disparadores (red, foco, registro): si ya se está enviando, se comparte ese envío.
let running: Promise<SendPendingResult> | undefined;

export function sendPendingProgress(): Promise<SendPendingResult> {
  running ??= sendAll()
    .catch(() => NOTHING_SENT)
    .finally(() => {
      running = undefined;
    });
  return running;
}

async function sendAll(): Promise<SendPendingResult> {
  const session = useSessionStore.getState().session;
  if (!session) return NOTHING_SENT;

  const result = { ...NOTHING_SENT };
  const entries = await progressOutboxRepository.list(session.userId);
  for (const entry of entries.filter(({ status }) => status === 'pending')) {
    if (!isSameSession(session)) break;

    const outcome = await sendOne(entry);
    if (outcome === 'retry-later') break;
    if (outcome === 'sent') result.sentCount += 1;
    if (outcome === 'failed') result.failedCount += 1;
  }
  return result;
}

async function sendOne(entry: PendingProgress): Promise<SendOutcome> {
  try {
    await createProgressAction(entry.projectId, entry.payload, entry.photoUris);
  } catch (error) {
    if (isTemporarySendFailure(error)) return 'retry-later';
    await progressOutboxRepository.markFailed(entry.id, error instanceof Error ? error.message : String(error));
    return 'failed';
  }

  await progressOutboxRepository.remove(entry.id);
  deletePhotoFolder(entry.id);
  return 'sent';
}
