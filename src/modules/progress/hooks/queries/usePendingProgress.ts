import { useQuery } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { selectUserId, useSessionStore } from '@/lib/session';
import type { PendingProgress } from '@/modules/progress/interfaces/pending-progress.interface';
import { progressOutboxRepository } from '@/modules/progress/repositories/progress-outbox.repository';

// La cola del usuario es una sola lectura; cada pantalla toma de ella lo que necesita con `select`.
export function usePendingProgress<T = PendingProgress[]>(select?: (entries: PendingProgress[]) => T) {
  const userId = useSessionStore(selectUserId);

  return useQuery({
    queryKey: progressKeys.pending(userId),
    queryFn: () => (userId ? progressOutboxRepository.list(userId) : []),
    select,
    enabled: userId !== null,
    networkMode: 'always',
  });
}
