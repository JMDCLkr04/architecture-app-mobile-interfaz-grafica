import { useProgressSummary } from '@/modules/progress/hooks/queries/useProgressSummary';
import type { ProgressSummary } from '@/modules/progress/interfaces/progress-summary.interface';

export function useBudgetItemProgress(projectId: string, budgetItemId: string) {
  return useProgressSummary(projectId, ({ items }: ProgressSummary) =>
    items.filter((item) => item.budgetItemId === budgetItemId));
}
