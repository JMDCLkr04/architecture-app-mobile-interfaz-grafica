import { getCurrentCoordinates } from '@/lib/location';
import { createProgressAction } from '@/modules/progress/actions/create-progress.action';
import { createRegisterProgress } from '@/modules/progress/services/register-progress.service';

export { getProgressSummaryAction as loadProgressSummary } from '@/modules/progress/actions/get-progress-summary.action';

export const registerProgress = createRegisterProgress({
  saveProgress: (projectId, payload) => createProgressAction(projectId, payload),
  getLocation: getCurrentCoordinates,
});
