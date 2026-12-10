import { useQuery } from '@tanstack/react-query';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { selectUserId, useSessionStore } from '@/lib/session';
import { getProjectAction } from '@/modules/projects/actions/get-project.action';

export function useProjectDetail(id: string) {
  const userId = useSessionStore(selectUserId);

  return useQuery({
    queryKey: projectKeys.detail(userId, id),
    queryFn: ({ signal }) => getProjectAction(id, signal),
    enabled: userId !== null && Boolean(id),
  });
}
