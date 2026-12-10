import { useQuery } from '@tanstack/react-query';

import { budgetKeys } from '@/lib/query/keys/budget.keys';
import { useUserId } from '@/lib/session';
import { loadBudgetItem } from '@/modules/budget/services/budget-api.dependencies';

export function useBudgetItem(projectId: string, budgetItemId: string) {
  const userId = useUserId();

  return useQuery({
    queryKey: budgetKeys.item(userId, projectId, budgetItemId),
    queryFn: ({ signal }) => loadBudgetItem(projectId, budgetItemId, signal),
    enabled: userId !== null && Boolean(projectId) && Boolean(budgetItemId),
  });
}
