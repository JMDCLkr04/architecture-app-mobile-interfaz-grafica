import { useQuery } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useSessionStore } from '@/lib/session';
import { loadFinancialSummary } from '@/modules/progress/services/progress-api.dependencies';

export function useFinancialSummary(projectId: string) {
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useQuery({
    queryKey: progressKeys.financial(userId, projectId),
    queryFn: ({ signal }) => loadFinancialSummary(projectId, signal),
    enabled: userId !== null && Boolean(projectId),
  });
}
