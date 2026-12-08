import { getSession, isSameSession } from '@/lib/session';
import { getProjectsAction } from '@/modules/projects/actions/get-projects.action';
import { projectListRepository } from '@/modules/projects/repositories/project-list.repository';
import { createRefreshProjects } from '@/modules/projects/services/refresh-projects.service';
import type { ProjectListReader } from '@/modules/projects/interfaces/project-list.interface';

export const projectListReader: ProjectListReader = projectListRepository;

export const removeSavedProjects = (userId: string) => projectListRepository.remove(userId);

export const refreshProjects = createRefreshProjects({
  downloadChanges: getProjectsAction,
  repository: projectListRepository,
  getSession,
  isSameSession,
});
