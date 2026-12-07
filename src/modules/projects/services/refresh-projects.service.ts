import { ApiError } from '@/lib/api/error';
import type { Session } from '@/lib/session';
import type {
  ProjectListRepository,
  ProjectSyncBatch,
} from '@/modules/projects/interfaces/project-list.interface';

export type RefreshProjectsResult =
  | { status: 'saved' }
  | { status: 'revoked'; error: ApiError }
  | { status: 'discarded' };

interface RefreshProjectsDependencies {
  downloadChanges: (checkpoint: string | null, signal?: AbortSignal) => Promise<ProjectSyncBatch>;
  repository: Pick<ProjectListRepository, 'readCheckpoint' | 'applyChanges' | 'remove'>;
  isSameSession: (session: Session, signal?: AbortSignal) => boolean;
}

export function createRefreshProjects({
  downloadChanges,
  repository,
  isSameSession,
}: RefreshProjectsDependencies) {
  return async function refreshProjects(
    session: Session,
    signal?: AbortSignal,
    options?: { fullDownload?: boolean },
  ): Promise<RefreshProjectsResult> {
    const canWrite = () => isSameSession(session, signal);
    if (!canWrite()) return { status: 'discarded' };

    const checkpoint = await repository.readCheckpoint(session.userId);
    if (!canWrite()) return { status: 'discarded' };

    let batch: ProjectSyncBatch;
    try {
      batch = await downloadChanges(options?.fullDownload ? null : checkpoint, signal);
    } catch (error) {
      return handleDownloadError(error, session.userId, repository, canWrite);
    }

    if (!canWrite()) return { status: 'discarded' };
    const saved = await repository.applyChanges(session.userId, checkpoint, batch, canWrite);
    return saved ? { status: 'saved' } : { status: 'discarded' };
  };
}

async function handleDownloadError(
  error: unknown,
  userId: string,
  repository: Pick<ProjectListRepository, 'remove'>,
  canWrite: () => boolean,
): Promise<RefreshProjectsResult> {
  if (!canWrite()) return { status: 'discarded' }; // La sesion cambio o se cancelo
  if (!(error instanceof ApiError) || error.status !== 403) throw error;

  // El servidor confirmo que esta cuenta no tiene permiso para consultar esta lista
  let cleanupError: unknown;
  try {
    if (await repository.remove(userId, canWrite)) return { status: 'revoked', error };
  } catch (cause) {
    cleanupError = cause;
  }
  return {
    status: 'revoked',
    error: new ApiError(
      'Se retiró el acceso a la lista. No se pudo borrar la copia local.',
      error.status,
      { cause: cleanupError },
    ),
  };
}
