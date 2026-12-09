import { getCurrentCoordinates } from '@/lib/location';
import { compressPhoto } from '@/lib/media/compress-photo';
import { createProgressAction } from '@/modules/progress/actions/create-progress.action';
import { getProgressEntriesAction } from '@/modules/progress/actions/get-progress-entries.action';
import { updateProgressAction } from '@/modules/progress/actions/update-progress.action';
import { uploadProgressPhotosAction } from '@/modules/progress/actions/upload-progress-photos.action';
import { createRegisterProgress } from '@/modules/progress/services/register-progress.service';
import { createUploadProgressPhotos } from '@/modules/progress/services/upload-progress-photos.service';
import { toProgressEntryQuery } from '@/modules/progress/utils/progress-entry-query';
import { toUpdateProgressPayload } from '@/modules/progress/utils/progress.mapper';
import type { ProgressEntry, ProgressEntryFilters } from '@/modules/progress/interfaces/progress-entry.interface';
import type { ProgressFormValues } from '@/modules/progress/schemas/progress-form.schema';

export { getFinancialSummaryAction as loadFinancialSummary } from '@/modules/progress/actions/get-financial-summary.action';
export { getRecordableItemsAction as loadRecordableItems } from '@/modules/progress/actions/get-recordable-items.action';
export { getProgressEntryAction as loadProgressEntry } from '@/modules/progress/actions/get-progress-entry.action';
export { getProgressFilterOptionsAction as loadProgressFilterOptions } from '@/modules/progress/actions/get-progress-filter-options.action';
export { getProgressSummaryAction as loadProgressSummary } from '@/modules/progress/actions/get-progress-summary.action';
export { deleteProgressPhotoAction as deleteProgressPhoto } from '@/modules/progress/actions/delete-progress-photo.action';
export { deactivateProgressAction as voidProgress } from '@/modules/progress/actions/deactivate-progress.action';

export const uploadProgressPhotos = createUploadProgressPhotos({
  compress: compressPhoto,
  upload: uploadProgressPhotosAction,
});

export const registerProgress = createRegisterProgress({
  saveProgress: (projectId, payload) => createProgressAction(projectId, payload),
  uploadPhotos: uploadProgressPhotos,
  getLocation: getCurrentCoordinates,
});

export const loadProgressEntries = (
  projectId: string,
  filters: ProgressEntryFilters,
  page: number,
  signal?: AbortSignal,
) => getProgressEntriesAction(projectId, toProgressEntryQuery(filters, page), signal);

export const saveProgressChanges = (projectId: string, entry: ProgressEntry, form: ProgressFormValues) =>
  updateProgressAction(projectId, entry.id, toUpdateProgressPayload(form, entry, new Date()));
