import { useQuery } from '@tanstack/react-query';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { getProjectAction } from '@/modules/projects/actions/get-project.action';

export function useProjectDetail(id: string) {
  return useQuery({
    queryKey: projectKeys.detail(id),
    queryFn: ({ signal }) => getProjectAction(id, signal),
    enabled: Boolean(id),
  });
}
