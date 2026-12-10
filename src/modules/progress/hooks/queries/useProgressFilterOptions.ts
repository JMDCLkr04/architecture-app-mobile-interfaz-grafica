import { useQuery } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useUserId } from '@/lib/session';
import { loadProgressFilterOptions } from '@/modules/progress/services/progress-api.dependencies';

export function useProgressFilterOptions(projectId: string) {
  const userId = useUserId();

  return useQuery({
    queryKey: progressKeys.filterOptions(userId, projectId),
    queryFn: ({ signal }) => loadProgressFilterOptions(projectId, signal),
    enabled: userId !== null && Boolean(projectId),
  });
}
