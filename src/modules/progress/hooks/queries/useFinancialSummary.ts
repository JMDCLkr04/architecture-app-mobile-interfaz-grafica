import { useQuery } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { selectUserId, useSessionStore } from '@/lib/session';
import { getFinancialSummaryAction } from '@/modules/progress/actions/get-financial-summary.action';

export function useFinancialSummary(projectId: string) {
  const userId = useSessionStore(selectUserId);

  return useQuery({
    queryKey: progressKeys.financial(userId, projectId),
    queryFn: ({ signal }) => getFinancialSummaryAction(projectId, signal),
    enabled: userId !== null && Boolean(projectId),
  });
}
