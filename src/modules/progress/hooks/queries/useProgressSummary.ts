import { useQuery } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useSessionStore } from '@/lib/session';
import { loadProgressSummary } from '@/modules/progress/services/progress-api.dependencies';
import type { ProgressSummary } from '@/modules/progress/interfaces/progress-summary.interface';

export function useProgressSummary<T = ProgressSummary>(
  projectId: string,
  select?: (summary: ProgressSummary) => T,
) {
  const userId = useSessionStore((state) => state.userId);

  return useQuery({
    queryKey: progressKeys.summary(userId, projectId),
    queryFn: ({ signal }) => loadProgressSummary(projectId, signal),
    enabled: userId !== null && Boolean(projectId),
    select,
  });
}
