import { useQuery } from '@tanstack/react-query';

import { selectUserId, useSessionStore } from '@/lib/session';
import { progressSummaryQueryOptions } from '@/modules/progress/hooks/queries/progress-query-options';
import type { ProgressSummary } from '@/modules/progress/interfaces/progress-summary.interface';

export function useProgressSummary<T = ProgressSummary>(
  projectId: string,
  select?: (summary: ProgressSummary) => T,
) {
  const userId = useSessionStore(selectUserId);

  return useQuery({ ...progressSummaryQueryOptions(userId, projectId), select });
}
