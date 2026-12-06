import { queryOptions, useQuery, useQueryClient } from '@tanstack/react-query';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { getSession, isSameSession } from '@/lib/session';
import { refreshProjects } from '@/modules/projects/services/project-list.dependencies';
import type { QueryClient } from '@tanstack/react-query';
import type { Session } from '@/lib/session';
import type { RefreshProjectsResult } from '@/modules/projects/services/refresh-projects.service';

type PublishedRefresh = Exclude<RefreshProjectsResult, { status: 'discarded' }>;

export function useRefreshProjects(userId: string | null) {
  return useQuery(projectRefreshOptions(useQueryClient(), userId));
}

export function projectRefreshOptions(queryClient: QueryClient, userId: string | null) {
  const queryKey = projectKeys.refresh(userId);

  return queryOptions({
    queryKey,
    enabled: userId !== null,
    staleTime: 0,
    gcTime: Infinity,
    retry: false,
    queryFn: async ({ signal }) => {
      const session = getSession();
      if (!session || session.userId !== userId) return null;

      const previous = queryClient.getQueryData<PublishedRefresh | null>(queryKey);
      const result = await refreshProjects(session, signal, {
        fullDownload: previous?.status === 'revoked',
      });
      if (!isSameSession(session)) return null;
      if (result.status === 'discarded') return previous ?? null;

      if (result.status === 'revoked') queryClient.setQueryData(queryKey, result);
      await refreshLocalQueries(queryClient, session, result);
      return result;
    },
  });
}

async function refreshLocalQueries(
  queryClient: QueryClient,
  session: Session,
  result: PublishedRefresh,
): Promise<void> {
  const filters = { queryKey: projectKeys.localLists(session.userId) };

  // An in-flight local read may still contain rows from before the transaction.
  await queryClient.cancelQueries(filters);
  if (!isSameSession(session)) return;

  if (result.status === 'revoked') {
    queryClient.setQueriesData(filters, null);
    return;
  }

  await queryClient.invalidateQueries(filters);
}
