import { useProgressSummary } from '@/modules/progress/hooks/queries/useProgressSummary';
import { overallProgressPercent } from '@/modules/progress/utils/overall-progress';

export function useOverallProgress(projectId: string) {
  return useProgressSummary(projectId, overallProgressPercent);
}
