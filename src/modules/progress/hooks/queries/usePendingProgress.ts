import { useQuery } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useSessionStore } from '@/lib/session';
import { progressOutboxRepository } from '@/modules/progress/repositories/progress-outbox.repository';

export function usePendingProgress(projectId: string) {
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useQuery({
    queryKey: progressKeys.pending(userId, projectId),
    queryFn: () => (userId ? progressOutboxRepository.listByProject(userId, projectId) : []),
    enabled: userId !== null,
    networkMode: 'always',
  });
}
