import { useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';

import { useSessionStore } from '@/lib/session';
import {
  progressSummaryQueryOptions,
  recordableItemsQueryOptions,
} from '@/modules/progress/hooks/queries/progress-query-options';

const FULL_ITEM_LIST = {};

// Descarga la obra y sus rubros de cada proyecto: quedan guardados para abrirlos y registrar sin conexión.
export function usePreloadProjectsOffline(projects: { id: string }[] | undefined) {
  const queryClient = useQueryClient();
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  useEffect(() => {
    if (!userId || !projects) return;
    for (const { id } of projects) {
      void queryClient.prefetchQuery(progressSummaryQueryOptions(userId, id));
      void queryClient.prefetchQuery(recordableItemsQueryOptions(userId, id, FULL_ITEM_LIST));
    }
  }, [queryClient, userId, projects]);
}
