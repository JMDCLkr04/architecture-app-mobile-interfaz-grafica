import { useSessionStore } from '@/lib/session';
import { useLocalProjects } from '@/modules/projects/hooks/queries/useLocalProjects';
import { useRefreshProjects } from '@/modules/projects/hooks/queries/useRefreshProjects';
import { resolveProjectListView } from '@/modules/projects/utils/project-list-view';
import type { ProjectStatus } from '@/modules/projects/interfaces/project.interface';

export function useProjects(status?: ProjectStatus) {
  const userId = useSessionStore((state) => state.session?.userId ?? null);
  const local = useLocalProjects(userId, status);
  const remote = useRefreshProjects(userId);
  const view = resolveProjectListView(local, remote);

  // Si falló la lectura de SQLite se reintenta esa lectura; si no, se vuelve a sincronizar.
  const refresh = () => {
    if (view.readError) void local.refetch();
    else void remote.refetch({ cancelRefetch: false });
  };

  return { ...view, refresh };
}
