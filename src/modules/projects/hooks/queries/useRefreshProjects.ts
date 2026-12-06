import { useQuery, useQueryClient } from '@tanstack/react-query';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { getSession } from '@/lib/session';
import { refreshProjects } from '@/modules/projects/services/project-list.dependencies';
import type { QueryClient } from '@tanstack/react-query';
import type { RefreshProjectsResult } from '@/modules/projects/services/refresh-projects.service';

export function useRefreshProjects(userId: string | null) {
  const queryClient = useQueryClient();

  return useQuery({
    queryKey: projectKeys.refresh(userId),
    enabled: userId !== null,
    staleTime: 0,
    retry: false,
    queryFn: async ({ signal }) => {
      const session = getSession();
      if (!session || session.userId !== userId) return null;

      const result = await refreshProjects(session, signal);
      if (result.status === 'stale' || signal.aborted) return null;

      await publishRefresh(queryClient, session.userId, result, signal);
      return result.status;
    },
  });
}

async function publishRefresh(
  queryClient: QueryClient,
  userId: string,
  result: Exclude<RefreshProjectsResult, { status: 'stale' }>,
  signal: AbortSignal,
): Promise<void> {
  const filters = { queryKey: projectKeys.localLists(userId) };

  // An in-flight local read may still contain rows from before the transaction.
  await queryClient.cancelQueries(filters);
  if (signal.aborted) return;

  if (result.status === 'revoked') {
    queryClient.setQueriesData(filters, null);
    throw result.error;
  }

  await queryClient.invalidateQueries(filters);
}
