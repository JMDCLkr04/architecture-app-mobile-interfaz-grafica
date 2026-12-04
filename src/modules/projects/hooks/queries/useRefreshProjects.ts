import { useQuery, useQueryClient } from '@tanstack/react-query';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { getSession } from '@/lib/session';
import { projectListService } from '@/modules/projects/services/project-list.dependencies';
import type { QueryClient } from '@tanstack/react-query';
import type { RefreshProjectsResult } from '@/modules/projects/services/project-list.service';

function publishRefresh(
  queryClient: QueryClient,
  userId: string,
  result: Exclude<RefreshProjectsResult, { status: 'stale' }>,
): number | null {
  const key = projectKeys.local(userId);
  const snapshot = result.status === 'updated' ? result.snapshot : null;

  // A read started by invalidation may still hold the previous snapshot.
  void queryClient.cancelQueries({ queryKey: key, exact: true });
  queryClient.setQueryData(key, snapshot);

  if (result.status === 'revoked') throw result.error;
  return snapshot?.lastSyncedAt ?? null;
}

export function useRefreshProjects(userId: string | null, isLocalReady: boolean) {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: projectKeys.refresh(userId),
    enabled: userId !== null && isLocalReady,
    staleTime: 0,
    retry: false,
    queryFn: async ({ signal }) => {
      const session = getSession();
      if (!session || session.userId !== userId) return null;

      const result = await projectListService.refreshProjects(session, signal);
      if (result.status === 'stale' || signal.aborted) return null;

      return publishRefresh(queryClient, session.userId, result);
    },
  });
}
