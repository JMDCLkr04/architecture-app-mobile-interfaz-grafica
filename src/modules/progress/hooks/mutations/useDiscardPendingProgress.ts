import { useMutation, useQueryClient } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useSessionStore } from '@/lib/session';
import { discardPendingProgress } from '@/modules/progress/services/pending-progress.dependencies';

export function useDiscardPendingProgress(projectId: string) {
  const queryClient = useQueryClient();
  const userId = useSessionStore((state) => state.userId);

  return useMutation({
    mutationFn: discardPendingProgress,
    networkMode: 'always',
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: progressKeys.pending(userId, projectId) });
      void queryClient.invalidateQueries({ queryKey: progressKeys.pendingCount(userId) });
    },
  });
}
