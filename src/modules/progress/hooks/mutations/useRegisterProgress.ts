import { onlineManager, useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useSessionStore } from '@/lib/session';
import { PENDING_PROGRESS_MESSAGES } from '@/modules/progress/constants/pending-progress.constants';
import { useSendPendingProgress } from '@/modules/progress/hooks/useSendPendingProgress';
import { queueProgress } from '@/modules/progress/services/pending-progress.dependencies';
import type { QueueProgressInput } from '@/modules/progress/services/queue-progress.service';

// El avance se guarda en el teléfono y se envía en cuanto haya conexión.
export function useRegisterProgress(projectId: string) {
  const queryClient = useQueryClient();
  const userId = useSessionStore((state) => state.userId);
  const sendPending = useSendPendingProgress();

  return useMutation({
    mutationFn: (input: QueueProgressInput) => queueProgress(projectId, input),
    // Guardar en la cola no necesita red: la mutación no debe pausarse sin conexión.
    networkMode: 'always',
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: progressKeys.pending(userId, projectId) });
      void queryClient.invalidateQueries({ queryKey: progressKeys.pendingCount(userId) });
      Toast.show({
        type: 'success',
        text1: PENDING_PROGRESS_MESSAGES.saved,
        text2: onlineManager.isOnline() ? PENDING_PROGRESS_MESSAGES.sending : PENDING_PROGRESS_MESSAGES.waitingConnection,
      });
      void sendPending();
    },
  });
}
