import { isSameSession } from '@/lib/session';
import { getProjectsAction } from '@/modules/projects/actions/get-projects.action';
import { projectListRepository } from '@/modules/projects/repositories/project-list.repository';
import { createRefreshProjects } from '@/modules/projects/services/refresh-projects.service';
import type { ProjectListSnapshot } from '@/modules/projects/interfaces/project-list.interface';
import type { ProjectStatus } from '@/modules/projects/interfaces/project.interface';

export function readLocalProjects(
  userId: string,
  status?: ProjectStatus,
): Promise<ProjectListSnapshot | null> {
  return projectListRepository.read(userId, status);
}

export const refreshProjects = createRefreshProjects({
  list: getProjectsAction,
  repository: projectListRepository,
  isSameSession,
});
