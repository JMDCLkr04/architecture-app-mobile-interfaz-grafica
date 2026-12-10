import { queryOptions } from '@tanstack/react-query';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { loadProgressSummary, loadRecordableItems } from '@/modules/progress/services/progress-api.dependencies';
import type { RecordableItemsQuery } from '@/modules/progress/interfaces/recordable-item.interface';

// Compartidas por los hooks y la precarga: misma clave y misma forma de cargar.
// networkMode 'always': sin conexión el servicio responde con la copia guardada en vez de pausarse.
// refetchOnReconnect 'always': esa copia cuenta como dato fresco; al volver la red se pide igual al servidor.
export function progressSummaryQueryOptions(userId: string | null, projectId: string) {
  return queryOptions({
    queryKey: progressKeys.summary(userId, projectId),
    queryFn: ({ signal }) => loadProgressSummary(projectId, signal),
    enabled: userId !== null && Boolean(projectId),
    networkMode: 'always',
    refetchOnReconnect: 'always',
  });
}

export function recordableItemsQueryOptions(userId: string | null, projectId: string, query: RecordableItemsQuery) {
  return queryOptions({
    queryKey: progressKeys.recordableItems(userId, projectId, query),
    queryFn: ({ signal }) => loadRecordableItems(projectId, query, signal),
    enabled: userId !== null && Boolean(projectId),
    networkMode: 'always',
    refetchOnReconnect: 'always',
  });
}
