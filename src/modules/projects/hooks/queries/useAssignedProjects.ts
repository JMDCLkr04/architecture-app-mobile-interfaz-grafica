import { useQuery } from '@tanstack/react-query';

import { OFFLINE_QUERY_OPTIONS } from '@/lib/offline/offline-query-options';
import { projectKeys } from '@/lib/query/keys/projects.keys';
import { selectUserId, useSessionStore } from '@/lib/session';
import { loadAssignedProjects } from '@/modules/projects/services/project-offline.service';

export function useAssignedProjects() {
  const userId = useSessionStore(selectUserId);

  return useQuery({
    queryKey: projectKeys.assigned(userId),
    queryFn: ({ signal }) => loadAssignedProjects(signal),
    enabled: userId !== null,
    ...OFFLINE_QUERY_OPTIONS,
  });
}
