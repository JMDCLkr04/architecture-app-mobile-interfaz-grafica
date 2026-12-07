import { getCurrentCoordinates } from '@/lib/location';
import { createProgressAction } from '@/modules/progress/actions/create-progress.action';
import { getProgressEntriesAction } from '@/modules/progress/actions/get-progress-entries.action';
import { createRegisterProgress } from '@/modules/progress/services/register-progress.service';
import { toProgressEntryQuery } from '@/modules/progress/utils/progress-entry-query';
import type { ProgressEntryFilters } from '@/modules/progress/interfaces/progress-entry.interface';

export { getProgressSummaryAction as loadProgressSummary } from '@/modules/progress/actions/get-progress-summary.action';

export const registerProgress = createRegisterProgress({
  saveProgress: (projectId, payload) => createProgressAction(projectId, payload),
  getLocation: getCurrentCoordinates,
});

export const loadProgressEntries = (
  projectId: string,
  filters: ProgressEntryFilters,
  page: number,
  signal?: AbortSignal,
) => getProgressEntriesAction(projectId, toProgressEntryQuery(filters, page), signal);
