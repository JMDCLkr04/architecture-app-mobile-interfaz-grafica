import { loadWithOfflineCopy } from '@/lib/offline/offline-copy.service';
import { offlineKeys } from '@/lib/offline/offline-keys';
import { getProgressSummaryAction } from '@/modules/progress/actions/get-progress-summary.action';
import { getRecordableItemsAction } from '@/modules/progress/actions/get-recordable-items.action';
import type { RecordableItemsQuery } from '@/modules/progress/interfaces/recordable-item.interface';
import { progressSummarySchema } from '@/modules/progress/schemas/progress-summary.schema';
import { recordableItemListSchema } from '@/modules/progress/schemas/recordable-item.schema';

export function loadProgressSummary(projectId: string, signal?: AbortSignal) {
  return loadWithOfflineCopy({
    key: offlineKeys.progressSummary(projectId),
    schema: progressSummarySchema,
    download: () => getProgressSummaryAction(projectId, signal),
    signal,
  });
}

// Solo la lista completa se guarda sin conexión: es la que usa el formulario de un avance nuevo.
export function loadRecordableItems(projectId: string, query: RecordableItemsQuery, signal?: AbortSignal) {
  const isFullList = !query.budgetItemId && !query.excludeProgressId;
  if (!isFullList) return getRecordableItemsAction(projectId, query, signal);

  return loadWithOfflineCopy({
    key: offlineKeys.recordableItems(projectId),
    schema: recordableItemListSchema,
    download: () => getRecordableItemsAction(projectId, query, signal),
    signal,
  });
}
