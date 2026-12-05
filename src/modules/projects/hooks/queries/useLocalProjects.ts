import { useQuery } from '@tanstack/react-query';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { projectListService } from '@/modules/projects/services/project-list.dependencies';
import type { ProjectStatus } from '@/modules/projects/interfaces/project.interface';

export function useLocalProjects(userId: string | null, status?: ProjectStatus) {
  return useQuery({
    queryKey: projectKeys.local(userId, status),
    queryFn: () => userId ? projectListService.readProjects(userId, status) : null,
    enabled: userId !== null,
    networkMode: 'always',
    staleTime: Infinity,
    retry: false,
  });
}
