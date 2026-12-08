import { useProgressSummary } from '@/modules/progress/hooks/queries/useProgressSummary';
import type { ProgressSummary } from '@/modules/progress/interfaces/progress-summary.interface';

const selectProgressPercent = (summary: ProgressSummary): number => summary.progressPercent;

export function useOverallProgress(projectId: string) {
  return useProgressSummary(projectId, selectProgressPercent);
}
