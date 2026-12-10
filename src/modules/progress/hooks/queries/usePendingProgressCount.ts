import { useQuery } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useSessionStore } from '@/lib/session';
import { progressOutboxRepository } from '@/modules/progress/repositories/progress-outbox.repository';

export function usePendingProgressCount() {
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  const { data } = useQuery({
    queryKey: progressKeys.pendingCount(userId),
    queryFn: () => (userId ? progressOutboxRepository.countByOwner(userId) : 0),
    enabled: userId !== null,
    networkMode: 'always',
  });
  return data ?? 0;
}
