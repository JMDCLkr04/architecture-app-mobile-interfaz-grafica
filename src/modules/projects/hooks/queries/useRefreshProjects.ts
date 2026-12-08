import { useQuery, useQueryClient } from '@tanstack/react-query';
import type { QueryClient } from '@tanstack/react-query';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { isSameSession } from '@/lib/session';
import { refreshProjects } from '@/modules/projects/services/project-list.dependencies';
import type { Session } from '@/lib/session';
import type { ProjectListSync } from '@/modules/projects/services/refresh-projects.service';

export function useRefreshProjects(userId: string | null) {
  const queryClient = useQueryClient();
  const queryKey = projectKeys.refresh(userId);

  return useQuery({
    queryKey,
    enabled: userId !== null,
    staleTime: 0,
    gcTime: Infinity,
    retry: false,
    queryFn: async ({ signal }) => {
      const previous = queryClient.getQueryData<ProjectListSync | null>(queryKey) ?? null;
      const outcome = await refreshProjects(userId, previous, signal);
      if (outcome.status === 'published') await publishSync(queryClient, outcome.session, outcome.result);
      return outcome.result;
    },
  });
}

// Aplica el resultado a la caché: las lecturas locales releen SQLite o se vacían tras un revoke.
async function publishSync(queryClient: QueryClient, session: Session, result: ProjectListSync): Promise<void> {
  const localLists = { queryKey: projectKeys.localLists(session.userId) };
  if (result.status === 'revoked') queryClient.setQueryData(projectKeys.refresh(session.userId), result);

  // Una lectura local en curso puede traer filas anteriores a la transacción.
  await queryClient.cancelQueries(localLists);
  if (!isSameSession(session)) return;

  if (result.status === 'revoked') {
    queryClient.setQueriesData(localLists, null);
    return;
  }
  await queryClient.invalidateQueries(localLists);
}
