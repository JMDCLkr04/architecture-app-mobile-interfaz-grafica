import { useSessionStore } from '@/lib/session';
import { useLocalProjects } from '@/modules/projects/hooks/queries/useLocalProjects';
import { useRefreshProjects } from '@/modules/projects/hooks/queries/useRefreshProjects';
import { resolveProjectListState } from '@/modules/projects/utils/project-list-state';
import type { ProjectStatus } from '@/modules/projects/interfaces/project.interface';

export function useProjects(status?: ProjectStatus) {
  const userId = useSessionStore((state) => state.userId);
  const local = useLocalProjects(userId, status);
  const remote = useRefreshProjects(userId);
  const state = resolveProjectListState(local, remote);

  // Si falló la lectura de SQLite se reintenta esa lectura; si no, se vuelve a sincronizar.
  const refresh = () => {
    if (state.readError) void local.refetch();
    else void remote.refetch({ cancelRefetch: false });
  };

  return { ...state, refresh };
}
