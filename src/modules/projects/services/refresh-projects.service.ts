import { ApiError } from '@/lib/api/error';
import type { Session } from '@/lib/session';
import type {
  ProjectListRepository,
  ProjectSyncBatch,
} from '@/modules/projects/interfaces/project-list.interface';

export type ProjectListSync =
  | { status: 'saved' }
  | { status: 'revoked'; error: ApiError };

// published: hay un resultado nuevo que la UI debe aplicar. skipped: se conserva el resultado anterior.
export type RefreshProjectsOutcome =
  | { status: 'published'; session: Session; result: ProjectListSync }
  | { status: 'skipped'; result: ProjectListSync | null };

type SyncAttempt = ProjectListSync | { status: 'discarded' };

type SyncRepository = Pick<ProjectListRepository, 'readCheckpoint' | 'applyChanges' | 'remove'>;

interface RefreshProjectsDependencies {
  downloadChanges: (checkpoint: string | null, signal?: AbortSignal) => Promise<ProjectSyncBatch>;
  repository: SyncRepository;
  getSession: () => Session | null;
  isSameSession: (session: Session, signal?: AbortSignal) => boolean;
}

const SKIPPED_WITHOUT_RESULT: RefreshProjectsOutcome = { status: 'skipped', result: null };

export function createRefreshProjects(dependencies: RefreshProjectsDependencies) {
  const { getSession, isSameSession } = dependencies;
  const syncOnce = createSyncOnce(dependencies);

  return async function refreshProjects(
    userId: string | null,
    previous: ProjectListSync | null,
    signal?: AbortSignal,
  ): Promise<RefreshProjectsOutcome> {
    const session = getSession();
    if (!session || session.userId !== userId) return SKIPPED_WITHOUT_RESULT;

    // Tras un revoke ya no hay copia local: se pide la lista completa.
    const attempt = await syncOnce(session, previous?.status === 'revoked', signal);
    if (!isSameSession(session)) return SKIPPED_WITHOUT_RESULT;
    if (attempt.status === 'discarded') return { status: 'skipped', result: previous };

    return { status: 'published', session, result: attempt };
  };
}

function createSyncOnce({ downloadChanges, repository, isSameSession }: RefreshProjectsDependencies) {
  return async function syncOnce(
    session: Session,
    isFullDownload: boolean,
    signal?: AbortSignal,
  ): Promise<SyncAttempt> {
    const canWrite = () => isSameSession(session, signal);
    if (!canWrite()) return { status: 'discarded' };

    const checkpoint = await repository.readCheckpoint(session.userId);
    if (!canWrite()) return { status: 'discarded' };

    const download = await downloadChanges(isFullDownload ? null : checkpoint, signal)
      .then((batch) => ({ batch }))
      .catch((error: unknown) => ({ failure: error }));
    if ('failure' in download) return handleDownloadError(download.failure, session.userId, repository, canWrite);

    if (!canWrite()) return { status: 'discarded' };
    const isSaved = await repository.applyChanges(session.userId, checkpoint, download.batch, canWrite);
    return isSaved ? { status: 'saved' } : { status: 'discarded' };
  };
}

async function handleDownloadError(
  error: unknown,
  userId: string,
  repository: Pick<SyncRepository, 'remove'>,
  canWrite: () => boolean,
): Promise<SyncAttempt> {
  if (!canWrite()) return { status: 'discarded' };
  if (!(error instanceof ApiError) || error.status !== 403) throw error;

  // El servidor confirmó que esta cuenta ya no puede consultar la lista: se borra la copia local.
  try {
    if (await repository.remove(userId, canWrite)) return { status: 'revoked', error };
    return { status: 'revoked', error: localCopyNotRemoved(error) };
  } catch (cause) {
    return { status: 'revoked', error: localCopyNotRemoved(error, cause) };
  }
}

function localCopyNotRemoved(error: ApiError, cause?: unknown): ApiError {
  return new ApiError('Se retiró el acceso a la lista. No se pudo borrar la copia local.', error.status, { cause });
}
