import { useSessionStore } from '@/lib/session';
import { useLocalProjects } from '@/modules/projects/hooks/queries/useLocalProjects';
import { useRefreshProjects } from '@/modules/projects/hooks/queries/useRefreshProjects';
import { projectListReader } from '@/modules/projects/services/project-list.dependencies';
import type { ProjectStatus } from '@/modules/projects/interfaces/project.interface';

export function useProjects(status?: ProjectStatus) {
  const userId = useSessionStore((state) => state.userId);
  const local = useLocalProjects(projectListReader, userId, status);
  const remote = useRefreshProjects(userId);
  const revoked = remote.data?.status === 'revoked' ? remote.data : null;
  const snapshot = revoked ? null : local.data;
  const readError = revoked ? null : local.error;

  function refresh() {
    if (readError) {
      void local.refetch();
    } else {
      void remote.refetch({ cancelRefetch: false });
    }
  }

  return {
    data: snapshot?.projects,
    isLoading: !revoked && (local.isLoading || (!snapshot && !readError && remote.isFetching)),
    isRefreshing: !!snapshot && (local.isFetching || remote.isFetching),
    isRefreshPaused: remote.isPaused,
    readError,
    syncError: revoked?.error ?? remote.error,
    lastSyncedAt: snapshot?.lastSyncedAt ?? null,
    refresh,
  };
}
