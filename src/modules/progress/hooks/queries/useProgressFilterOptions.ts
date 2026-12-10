import { useQuery } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useSessionStore } from '@/lib/session';
import { loadProgressFilterOptions } from '@/modules/progress/services/progress-api.dependencies';

export function useProgressFilterOptions(projectId: string) {
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useQuery({
    queryKey: progressKeys.filterOptions(userId, projectId),
    queryFn: ({ signal }) => loadProgressFilterOptions(projectId, signal),
    enabled: userId !== null && Boolean(projectId),
  });
}
