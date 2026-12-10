import { useQuery } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useSessionStore } from '@/lib/session';
import { getProgressFilterOptionsAction } from '@/modules/progress/actions/get-progress-filter-options.action';

export function useProgressFilterOptions(projectId: string) {
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useQuery({
    queryKey: progressKeys.filterOptions(userId, projectId),
    queryFn: ({ signal }) => getProgressFilterOptionsAction(projectId, signal),
    enabled: userId !== null && Boolean(projectId),
  });
}
