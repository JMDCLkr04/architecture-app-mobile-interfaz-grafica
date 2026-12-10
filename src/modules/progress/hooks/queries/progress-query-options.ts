import { queryOptions } from '@tanstack/react-query';

import { OFFLINE_QUERY_OPTIONS } from '@/lib/offline/offline-query-options';
import { progressKeys } from '@/lib/query/keys/progress.keys';
import { loadProgressSummary, loadRecordableItems } from '@/modules/progress/services/progress-offline.service';
import type { RecordableItemsQuery } from '@/modules/progress/interfaces/recordable-item.interface';

// Compartidas por los hooks y la precarga: misma clave y misma forma de cargar.
export function progressSummaryQueryOptions(userId: string | null, projectId: string) {
  return queryOptions({
    queryKey: progressKeys.summary(userId, projectId),
    queryFn: ({ signal }) => loadProgressSummary(projectId, signal),
    enabled: userId !== null && Boolean(projectId),
    ...OFFLINE_QUERY_OPTIONS,
  });
}

export function recordableItemsQueryOptions(userId: string | null, projectId: string, query: RecordableItemsQuery) {
  return queryOptions({
    queryKey: progressKeys.recordableItems(userId, projectId, query),
    queryFn: ({ signal }) => loadRecordableItems(projectId, query, signal),
    enabled: userId !== null && Boolean(projectId),
    ...OFFLINE_QUERY_OPTIONS,
  });
}
