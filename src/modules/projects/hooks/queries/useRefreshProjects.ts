import { useQuery, useQueryClient } from '@tanstack/react-query';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { getSession } from '@/lib/session';
import { projectListService } from '@/modules/projects/services/project-list.dependencies';
import type { QueryClient } from '@tanstack/react-query';
import type { RefreshProjectsResult } from '@/modules/projects/services/project-list.service';

async function publishRefresh(
  queryClient: QueryClient,
  userId: string,
  result: Exclude<RefreshProjectsResult, { status: 'stale' }>,
  signal: AbortSignal,
): Promise<number | null> {
  const filters = { queryKey: projectKeys.localLists(userId) };

  // An in-flight local read may still contain rows from before the transaction.
  await queryClient.cancelQueries(filters);
  if (signal.aborted) return null;

  if (result.status === 'revoked') {
    queryClient.setQueriesData(filters, null);
    throw result.error;
  }

  await queryClient.invalidateQueries(filters);
  return result.lastSyncedAt;
}

export function useRefreshProjects(userId: string | null, isLocalReady: boolean) {
  const queryClient = useQueryClient();
  const hasReadLocalList = isLocalReady || queryClient
    .getQueriesData({ queryKey: projectKeys.localLists(userId) })
    .some(([, snapshot]) => snapshot !== undefined);

  return useQuery({
    queryKey: projectKeys.refresh(userId),
    enabled: userId !== null && hasReadLocalList,
    staleTime: 0,
    retry: false,
    queryFn: async ({ signal }) => {
      const session = getSession();
      if (!session || session.userId !== userId) return null;

      const result = await projectListService.refreshProjects(session, signal);
      if (result.status === 'stale' || signal.aborted) return null;

      return publishRefresh(queryClient, session.userId, result, signal);
    },
  });
}
