import { onlineManager } from '@tanstack/react-query';
import { useEffect } from 'react';
import { AppState } from 'react-native';

import { useSendPendingProgress } from '@/modules/progress/hooks/useSendPendingProgress';

// Envía los avances guardados al abrir la app, al volver la conexión y al volver a primer plano.
export function usePendingProgressSync() {
  const sendPending = useSendPendingProgress();

  useEffect(() => {
    void sendPending();
    const unsubscribeOnline = onlineManager.subscribe((isOnline) => {
      if (isOnline) void sendPending();
    });
    const appStateSubscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') void sendPending();
    });

    return () => {
      unsubscribeOnline();
      appStateSubscription.remove();
    };
  }, [sendPending]);
}
