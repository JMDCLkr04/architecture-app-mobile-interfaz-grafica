import { useQuery } from '@tanstack/react-query';

import { budgetKeys } from '@/lib/query/keys/budget.keys';
import { useSessionStore } from '@/lib/session';
import { loadBudgetItem } from '@/modules/budget/services/budget-api.dependencies';

export function useBudgetItem(projectId: string, budgetItemId: string) {
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useQuery({
    queryKey: budgetKeys.item(userId, projectId, budgetItemId),
    queryFn: ({ signal }) => loadBudgetItem(projectId, budgetItemId, signal),
    enabled: userId !== null && Boolean(projectId) && Boolean(budgetItemId),
  });
}
