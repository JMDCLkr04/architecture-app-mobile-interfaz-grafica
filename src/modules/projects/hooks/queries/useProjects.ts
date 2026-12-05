import { useSessionStore } from '@/lib/session';
import { useLocalProjects } from '@/modules/projects/hooks/queries/useLocalProjects';
import { useRefreshProjects } from '@/modules/projects/hooks/queries/useRefreshProjects';
import { projectListReader } from '@/modules/projects/services/project-list.dependencies';
import type { ProjectStatus } from '@/modules/projects/interfaces/project.interface';

export function useProjects(status?: ProjectStatus) {
  const userId = useSessionStore((state) => state.userId);
  const local = useLocalProjects(projectListReader, userId, status);
  const isLocalReady = local.data !== undefined;
  const remote = useRefreshProjects(userId, isLocalReady);
  const snapshot = local.data;

  function refresh() {
    if (local.isError) {
      void local.refetch();
    } else if (isLocalReady) {
      void remote.refetch({ cancelRefetch: false });
    }
  }

  return {
    data: snapshot?.projects,
    isLoading: local.isLoading || (!snapshot && remote.isFetching),
    isRefreshing: !!snapshot && remote.isFetching,
    isRefreshPaused: remote.isPaused,
    error: snapshot ? null : local.error ?? remote.error,
    refreshError: snapshot ? remote.error ?? local.error : null,
    lastSyncedAt: snapshot?.lastSyncedAt ?? null,
    refresh,
  };
}
