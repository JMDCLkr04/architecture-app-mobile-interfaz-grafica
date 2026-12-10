import { useQueryClient } from '@tanstack/react-query';
import { useCallback } from 'react';
import Toast from 'react-native-toast-message';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { projectKeys } from '@/lib/query/keys/projects.keys';
import { PENDING_PROGRESS_MESSAGES } from '@/modules/progress/constants/pending-progress.constants';
import { sendPendingProgress } from '@/modules/progress/services/send-pending-progress.service';

// Envía la cola y refresca las vistas de avances si algo cambió.
export function useSendPendingProgress() {
  const queryClient = useQueryClient();

  return useCallback(async () => {
    const { sentCount, failedCount } = await sendPendingProgress();
    if (sentCount + failedCount === 0) return;

    void queryClient.invalidateQueries({ queryKey: progressKeys.all });
    void queryClient.invalidateQueries({ queryKey: projectKeys.all });
    if (failedCount > 0) {
      Toast.show({
        type: 'error',
        text1: PENDING_PROGRESS_MESSAGES.rejected,
        text2: PENDING_PROGRESS_MESSAGES.reviewRejected,
      });
    }
  }, [queryClient]);
}
