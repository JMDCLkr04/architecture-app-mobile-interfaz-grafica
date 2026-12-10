import { useMutation, useQueryClient } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useUserId } from '@/lib/session';
import { discardPendingProgress } from '@/modules/progress/services/pending-progress.dependencies';

export function useDiscardPendingProgress(projectId: string) {
  const queryClient = useQueryClient();
  const userId = useUserId();

  return useMutation({
    mutationFn: discardPendingProgress,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: progressKeys.pending(userId, projectId) });
      void queryClient.invalidateQueries({ queryKey: progressKeys.pendingCount(userId) });
    },
  });
}
