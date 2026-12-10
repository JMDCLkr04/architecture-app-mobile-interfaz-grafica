import { useMutation, useQueryClient } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useSessionStore } from '@/lib/session';
import { discardPendingProgress } from '@/modules/progress/services/discard-pending-progress.service';

export function useDiscardPendingProgress(projectId: string) {
  const queryClient = useQueryClient();
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useMutation({
    mutationFn: discardPendingProgress,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: progressKeys.pending(userId, projectId) });
      void queryClient.invalidateQueries({ queryKey: progressKeys.pendingCount(userId) });
    },
  });
}
