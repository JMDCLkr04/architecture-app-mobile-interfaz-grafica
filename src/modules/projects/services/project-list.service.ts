import { ApiError } from '@/lib/api/error';
import type { Session } from '@/lib/session';
import type {
  ProjectListItem,
  ProjectListRepository,
  ProjectListSnapshot,
} from '@/modules/projects/interfaces/project-list.interface';

export type RefreshProjectsResult =
  | { status: 'updated'; snapshot: ProjectListSnapshot }
  | { status: 'revoked'; error: ApiError }
  | { status: 'stale' };

interface ProjectListDependencies {
  list: (signal?: AbortSignal) => Promise<ProjectListItem[]>;
  repository: ProjectListRepository;
  isSameSession: (session: Session, signal?: AbortSignal) => boolean;
}

export function createProjectListService({ list, repository, isSameSession }: ProjectListDependencies) {
  async function refreshProjects(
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
    const snapshot = await repository.replace(session.userId, projects, canWrite);
    if (!snapshot || !canWrite()) return { status: 'stale' };
    return { status: 'updated', snapshot };
  }

  return { readProjects: repository.read, refreshProjects };
}
