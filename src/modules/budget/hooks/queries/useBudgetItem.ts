import { useQuery } from '@tanstack/react-query';

import { budgetKeys } from '@/lib/query/keys/budget.keys';
import { selectUserId, useSessionStore } from '@/lib/session';
import { getBudgetItemAction } from '@/modules/budget/actions/get-budget-item.action';

export function useBudgetItem(projectId: string, budgetItemId: string) {
  const userId = useSessionStore(selectUserId);

  return useQuery({
    queryKey: budgetKeys.item(userId, projectId, budgetItemId),
    queryFn: ({ signal }) => getBudgetItemAction(projectId, budgetItemId, signal),
    enabled: userId !== null && Boolean(projectId) && Boolean(budgetItemId),
  });
}
