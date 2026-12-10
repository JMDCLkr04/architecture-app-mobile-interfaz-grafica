import { useQuery } from '@tanstack/react-query';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { useUserId } from '@/lib/session';
import { loadProjectOverviews } from '@/modules/projects/services/project-api.dependencies';
import { indexOverviewsById } from '@/modules/projects/utils/index-overviews';

// Dato complementario en línea: la lista de obras sigue saliendo de SQLite aunque esto falle.
export function useProjectOverviews() {
  const userId = useUserId();

  return useQuery({
    queryKey: projectKeys.overview(userId),
    queryFn: ({ signal }) => loadProjectOverviews(signal),
    enabled: userId !== null,
    select: indexOverviewsById,
  });
}
