import { useQuery } from '@tanstack/react-query';
import { useCallback } from 'react';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { projectListService } from '@/modules/projects/services/project-list.dependencies';
import type { ProjectListSnapshot } from '@/modules/projects/interfaces/project-list.interface';
import type { ProjectStatus } from '@/modules/projects/interfaces/project.interface';

export function useLocalProjects(userId: string | null, status?: ProjectStatus) {
  const select = useCallback((snapshot: ProjectListSnapshot | null) => {
    if (!snapshot || !status) return snapshot;

    return {
      ...snapshot,
      projects: snapshot.projects.filter((project) => project.status === status),
    };
  }, [status]);

  return useQuery({
    queryKey: projectKeys.local(userId),
    queryFn: () => userId ? projectListService.readProjects(userId) : null,
    enabled: userId !== null,
    networkMode: 'always',
    staleTime: Infinity,
    retry: false,
    select,
  });
}
