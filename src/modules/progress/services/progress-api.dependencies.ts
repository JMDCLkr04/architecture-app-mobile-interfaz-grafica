import { loadWithOfflineCopy, offlineKeys } from '@/lib/offline';
import { compressPhoto } from '@/lib/media/compress-photo';
import { getRecordableItemsAction } from '@/modules/progress/actions/get-recordable-items.action';
import { getProgressSummaryAction } from '@/modules/progress/actions/get-progress-summary.action';
import { getProgressEntriesAction } from '@/modules/progress/actions/get-progress-entries.action';
import { updateProgressAction } from '@/modules/progress/actions/update-progress.action';
import { createUpdateProgress } from '@/modules/progress/services/update-progress.service';
import { toProgressEntryQuery } from '@/modules/progress/utils/progress-entry-query';
import { progressSummarySchema } from '@/modules/progress/schemas/progress-summary.schema';
import { recordableItemListSchema } from '@/modules/progress/schemas/recordable-item.schema';
import type { ProgressEntryFilters } from '@/modules/progress/interfaces/progress-entry.interface';
import type { RecordableItemsQuery } from '@/modules/progress/interfaces/recordable-item.interface';

export { getFinancialSummaryAction as loadFinancialSummary } from '@/modules/progress/actions/get-financial-summary.action';
export { getProgressEntryAction as loadProgressEntry } from '@/modules/progress/actions/get-progress-entry.action';
export { getProgressFilterOptionsAction as loadProgressFilterOptions } from '@/modules/progress/actions/get-progress-filter-options.action';
export { deactivateProgressAction as voidProgress } from '@/modules/progress/actions/deactivate-progress.action';

export const loadProgressSummary = (projectId: string, signal?: AbortSignal) =>
  loadWithOfflineCopy({
    key: offlineKeys.progressSummary(projectId),
    schema: progressSummarySchema,
    download: () => getProgressSummaryAction(projectId, signal),
    signal,
  });

const isFullItemList = (query: RecordableItemsQuery) => !query.budgetItemId && !query.excludeProgressId;

// Solo la lista completa se guarda sin conexión: es la que usa el formulario de un avance nuevo.
export const loadRecordableItems = (projectId: string, query: RecordableItemsQuery, signal?: AbortSignal) =>
  isFullItemList(query)
    ? loadWithOfflineCopy({
        key: offlineKeys.recordableItems(projectId),
        schema: recordableItemListSchema,
        download: () => getRecordableItemsAction(projectId, query, signal),
        signal,
      })
    : getRecordableItemsAction(projectId, query, signal);

export const saveProgressChanges = createUpdateProgress({
  saveChanges: updateProgressAction,
  compress: compressPhoto,
});

export const loadProgressEntries = (
  projectId: string,
  filters: ProgressEntryFilters,
  page: number,
  signal?: AbortSignal,
) => getProgressEntriesAction(projectId, toProgressEntryQuery(filters, page), signal);
