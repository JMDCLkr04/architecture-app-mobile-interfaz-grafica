import { loadWithOfflineCopy, offlineKeys } from '@/lib/offline';
import { getAssignedProjectsAction } from '@/modules/projects/actions/get-assigned-projects.action';
import { assignedProjectListSchema } from '@/modules/projects/schemas/assigned-projects.schema';

export function loadAssignedProjects(signal?: AbortSignal) {
  return loadWithOfflineCopy({
    key: offlineKeys.assignedProjects(),
    schema: assignedProjectListSchema,
    download: () => getAssignedProjectsAction(signal),
    signal,
  });
}
