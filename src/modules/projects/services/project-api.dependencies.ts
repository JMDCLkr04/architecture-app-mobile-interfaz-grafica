import { loadWithOfflineCopy, offlineKeys } from '@/lib/offline';
import { getAssignedProjectsAction } from '@/modules/projects/actions/get-assigned-projects.action';
import { assignedProjectListSchema } from '@/modules/projects/schemas/assigned-projects.schema';

export { createProjectAction as saveProject } from '@/modules/projects/actions/create-project.action';
export { getProjectAction as loadProjectDetail } from '@/modules/projects/actions/get-project.action';
export { assignResidentAction as assignResident } from '@/modules/projects/actions/assign-resident.action';
export { removeResidentAction as removeResident } from '@/modules/projects/actions/remove-resident.action';
export { getProjectOverviewsAction as loadProjectOverviews } from '@/modules/projects/actions/get-project-overviews.action';

export const loadAssignedProjects = (signal?: AbortSignal) =>
  loadWithOfflineCopy({
    key: offlineKeys.assignedProjects(),
    schema: assignedProjectListSchema,
    download: () => getAssignedProjectsAction(signal),
    signal,
  });
