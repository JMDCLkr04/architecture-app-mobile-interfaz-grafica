import { useProgressSummary } from '@/modules/progress/hooks/queries/useProgressSummary';
import { summaryItems } from '@/modules/progress/utils/summary-items';
import type { ProgressSummary } from '@/modules/progress/interfaces/progress-summary.interface';

export function useBudgetItemProgress(projectId: string, budgetItemId: string) {
  return useProgressSummary(projectId, (summary: ProgressSummary) =>
    summaryItems(summary).filter((item) => item.budgetItemId === budgetItemId));
}
