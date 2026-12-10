import { useQuery } from '@tanstack/react-query';

import { OFFLINE_QUERY_OPTIONS } from '@/lib/offline/offline-query-options';
import { projectKeys } from '@/lib/query/keys/projects.keys';
import { selectUserId, useSessionStore } from '@/lib/session';
import { loadProjects } from '@/modules/projects/services/project-offline.service';
import type { ProjectStatus } from '@/modules/projects/interfaces/project.interface';

export function useProjects(status: ProjectStatus) {
  const userId = useSessionStore(selectUserId);

  return useQuery({
    queryKey: projectKeys.list(userId),
    queryFn: ({ signal }) => loadProjects(signal),
    select: (projects) => projects.filter((project) => project.status === status),
    enabled: userId !== null,
    ...OFFLINE_QUERY_OPTIONS,
  });
}
