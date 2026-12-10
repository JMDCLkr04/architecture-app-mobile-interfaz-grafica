import { loadWithOfflineCopy } from '@/lib/offline/offline-copy.service';
import { offlineKeys } from '@/lib/offline/offline-keys';
import { getAssignedProjectsAction } from '@/modules/projects/actions/get-assigned-projects.action';
import { getProjectsAction } from '@/modules/projects/actions/get-projects.action';
import { projectListSchema } from '@/modules/projects/schemas/project-list.schema';

export function loadProjects(signal?: AbortSignal) {
  return loadWithOfflineCopy({
    key: offlineKeys.projects(),
    schema: projectListSchema,
    download: () => getProjectsAction(signal),
    signal,
  });
}

export function loadAssignedProjects(signal?: AbortSignal) {
  return loadWithOfflineCopy({
    key: offlineKeys.assignedProjects(),
    schema: projectListSchema,
    download: () => getAssignedProjectsAction(signal),
    signal,
  });
}
