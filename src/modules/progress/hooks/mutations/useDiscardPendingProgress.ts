import { useMutation, useQueryClient } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { selectUserId, useSessionStore } from '@/lib/session';
import { discardPendingProgress } from '@/modules/progress/services/discard-pending-progress.service';

export function useDiscardPendingProgress() {
  const queryClient = useQueryClient();
  const userId = useSessionStore(selectUserId);

  return useMutation({
    mutationFn: discardPendingProgress,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: progressKeys.pending(userId) });
    },
  });
}
