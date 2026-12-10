import { useQuery } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useSessionStore } from '@/lib/session';
import { loadRecordableItems } from '@/modules/progress/services/progress-api.dependencies';
import type { RecordableItemsQuery } from '@/modules/progress/interfaces/recordable-item.interface';

export function useRecordableItems(projectId: string, query: RecordableItemsQuery = {}) {
  const userId = useSessionStore((state) => state.userId);

  return useQuery({
    queryKey: progressKeys.recordableItems(userId, projectId, query),
    queryFn: ({ signal }) => loadRecordableItems(projectId, query, signal),
    enabled: userId !== null && Boolean(projectId),
    // Sin conexión el servicio responde con la copia guardada: la consulta no debe quedar en pausa.
    networkMode: 'always',
  });
}
