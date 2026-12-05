import { ApiError } from '@/lib/api/error';
import type { Session } from '@/lib/session';
import type {
  ProjectListItem,
  ProjectListRepository,
} from '@/modules/projects/interfaces/project-list.interface';

export type RefreshProjectsResult =
  | { status: 'updated'; lastSyncedAt: number }
  | { status: 'revoked'; error: ApiError }
  | { status: 'stale' };

interface RefreshProjectsDependencies {
  list: (signal?: AbortSignal) => Promise<ProjectListItem[]>;
  repository: Pick<ProjectListRepository, 'replace' | 'remove'>;
  isSameSession: (session: Session, signal?: AbortSignal) => boolean;
}

export function createRefreshProjects({ list, repository, isSameSession }: RefreshProjectsDependencies) {
  return async function refreshProjects(
    session: Session,
    signal?: AbortSignal,
  ): Promise<RefreshProjectsResult> {
    const canWrite = () => isSameSession(session, signal);
    if (!canWrite()) return { status: 'stale' };

    let projects: ProjectListItem[];
    try {
      projects = await list(signal);
    } catch (error) {
      if (!canWrite()) return { status: 'stale' };
      if (!(error instanceof ApiError) || error.status !== 403) throw error;

      const removed = await repository.remove(session.userId, canWrite);
      if (!removed || !canWrite()) return { status: 'stale' };
      return { status: 'revoked', error };
    }

    if (!canWrite()) return { status: 'stale' };
    const lastSyncedAt = await repository.replace(session.userId, projects, canWrite);
    if (lastSyncedAt === null || !canWrite()) return { status: 'stale' };
    return { status: 'updated', lastSyncedAt };
  };
}
