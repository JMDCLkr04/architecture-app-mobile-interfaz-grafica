import { useProgressSummary } from '@/modules/progress/hooks/queries/useProgressSummary';
import { summaryItems } from '@/modules/progress/utils/summary-items';

export function useBudgetItems(projectId: string) {
  return useProgressSummary(projectId, summaryItems);
}
