import { isSameSession } from '@/lib/session';
import { getProjectsAction } from '@/modules/projects/actions/get-projects.action';
import { projectListRepository } from '@/modules/projects/repositories/project-list.repository';
import { createProjectListService } from '@/modules/projects/services/project-list.service';

export const projectListService = createProjectListService({
  list: getProjectsAction,
  repository: projectListRepository,
  isSameSession,
});
