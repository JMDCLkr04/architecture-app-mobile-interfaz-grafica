import { getCurrentCoordinates } from '@/lib/location';
import { compressPhoto } from '@/lib/media/compress-photo';
import { createProgressAction } from '@/modules/progress/actions/create-progress.action';
import { getProgressEntriesAction } from '@/modules/progress/actions/get-progress-entries.action';
import { updateProgressAction } from '@/modules/progress/actions/update-progress.action';
import { createRegisterProgress } from '@/modules/progress/services/register-progress.service';
import { createUpdateProgress } from '@/modules/progress/services/update-progress.service';
import { toProgressEntryQuery } from '@/modules/progress/utils/progress-entry-query';
import type { ProgressEntryFilters } from '@/modules/progress/interfaces/progress-entry.interface';

export { getFinancialSummaryAction as loadFinancialSummary } from '@/modules/progress/actions/get-financial-summary.action';
export { getRecordableItemsAction as loadRecordableItems } from '@/modules/progress/actions/get-recordable-items.action';
export { getProgressEntryAction as loadProgressEntry } from '@/modules/progress/actions/get-progress-entry.action';
export { getProgressFilterOptionsAction as loadProgressFilterOptions } from '@/modules/progress/actions/get-progress-filter-options.action';
export { getProgressSummaryAction as loadProgressSummary } from '@/modules/progress/actions/get-progress-summary.action';
export { deactivateProgressAction as voidProgress } from '@/modules/progress/actions/deactivate-progress.action';

export const registerProgress = createRegisterProgress({
  saveProgress: createProgressAction,
  compress: compressPhoto,
  getLocation: getCurrentCoordinates,
});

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
