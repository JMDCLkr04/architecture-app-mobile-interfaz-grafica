import { useQuery } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useUserId } from '@/lib/session';
import { pendingProgressReader } from '@/modules/progress/services/pending-progress.dependencies';

export function usePendingProgress(projectId: string) {
  const userId = useUserId();

  return useQuery({
    queryKey: progressKeys.pending(userId, projectId),
    queryFn: () => (userId ? pendingProgressReader.listByProject(userId, projectId) : []),
    enabled: userId !== null,
    networkMode: 'always',
  });
}
