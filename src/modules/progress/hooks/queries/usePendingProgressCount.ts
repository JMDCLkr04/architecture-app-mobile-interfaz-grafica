import { useQuery } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useUserId } from '@/lib/session';
import { pendingProgressReader } from '@/modules/progress/services/pending-progress.dependencies';

export function usePendingProgressCount() {
  const userId = useUserId();

  const { data } = useQuery({
    queryKey: progressKeys.pendingCount(userId),
    queryFn: () => (userId ? pendingProgressReader.countByOwner(userId) : 0),
    enabled: userId !== null,
    networkMode: 'always',
  });
  return data ?? 0;
}
