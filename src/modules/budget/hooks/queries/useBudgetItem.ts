import { useQuery } from '@tanstack/react-query';

import { budgetKeys } from '@/lib/query/keys/budget.keys';
import { useSessionStore } from '@/lib/session';
import { getBudgetItemAction } from '@/modules/budget/actions/get-budget-item.action';

export function useBudgetItem(projectId: string, budgetItemId: string) {
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useQuery({
    queryKey: budgetKeys.item(userId, projectId, budgetItemId),
    queryFn: ({ signal }) => getBudgetItemAction(projectId, budgetItemId, signal),
    enabled: userId !== null && Boolean(projectId) && Boolean(budgetItemId),
  });
}
