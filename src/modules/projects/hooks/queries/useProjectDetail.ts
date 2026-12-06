import { useQuery } from '@tanstack/react-query';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { loadProjectDetail } from '@/modules/projects/services/project-api.dependencies';

export function useProjectDetail(id: string) {
  return useQuery({
    queryKey: projectKeys.detail(id),
    queryFn: ({ signal }) => loadProjectDetail(id, signal),
    enabled: Boolean(id),
  });
}
