import { useQuery } from '@tanstack/react-query';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { getProjectsAction } from '@/modules/projects/actions/get-projects.action';
import type { ApiError } from '@/lib/api/error';
import type { Project, ProjectStatus } from '@/modules/projects/interfaces/project.interface';

export const useProjects = (status?: ProjectStatus) =>
  useQuery<Project[], ApiError>({
    queryKey: projectKeys.list(status),
    queryFn: () => getProjectsAction(status),
  });
