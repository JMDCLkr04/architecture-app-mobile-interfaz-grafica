import { useQuery } from '@tanstack/react-query';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { useSessionStore } from '@/lib/session';
import { getProjectOverviewsAction } from '@/modules/projects/actions/get-project-overviews.action';
import { indexOverviewsById } from '@/modules/projects/utils/index-overviews';

// Dato complementario en línea: la lista de obras sigue saliendo de SQLite aunque esto falle.
export function useProjectOverviews() {
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useQuery({
    queryKey: projectKeys.overview(userId),
    queryFn: ({ signal }) => getProjectOverviewsAction(signal),
    enabled: userId !== null,
    select: indexOverviewsById,
  });
}
