import { ApiError } from '@/lib/api/error';
import type { Session } from '@/lib/session';
import type {
  ProjectListRepository,
  ProjectSyncBatch,
} from '@/modules/projects/interfaces/project-list.interface';

export type RefreshProjectsResult =
  | { status: 'updated'; lastSyncedAt: number }
  | { status: 'revoked'; error: ApiError }
  | { status: 'stale' };

interface RefreshProjectsDependencies {
  list: (since: string | null, signal?: AbortSignal) => Promise<ProjectSyncBatch>;
  repository: Pick<ProjectListRepository, 'readSyncSince' | 'applyChanges' | 'remove'>;
  isSameSession: (session: Session, signal?: AbortSignal) => boolean;
}

export function createRefreshProjects({ list, repository, isSameSession }: RefreshProjectsDependencies) {
  return async function refreshProjects(
    session: Session,
    signal?: AbortSignal,
  ): Promise<RefreshProjectsResult> {
    const canWrite = () => isSameSession(session, signal);
    if (!canWrite()) return { status: 'stale' };

    const since = await repository.readSyncSince(session.userId);
    if (!canWrite()) return { status: 'stale' };

    let batch: ProjectSyncBatch;
    try {
      batch = await list(since, signal);
    } catch (error) {
      if (!canWrite()) return { status: 'stale' };
      if (!(error instanceof ApiError) || error.status !== 403) throw error;

      const removed = await repository.remove(session.userId, canWrite);
      if (!removed || !canWrite()) return { status: 'stale' };
      return { status: 'revoked', error };
    }

    if (!canWrite()) return { status: 'stale' };
    const lastSyncedAt = await repository.applyChanges(session.userId, since, batch, canWrite);
    if (lastSyncedAt === null || !canWrite()) return { status: 'stale' };
    return { status: 'updated', lastSyncedAt };
  };
}
