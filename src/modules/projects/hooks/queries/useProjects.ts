import { useQuery } from '@tanstack/react-query';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { useSessionStore } from '@/lib/session';
import { loadProjects } from '@/modules/projects/services/project-offline.service';
import type { ProjectStatus } from '@/modules/projects/interfaces/project.interface';

export function useProjects(status: ProjectStatus) {
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useQuery({
    queryKey: projectKeys.list(userId),
    queryFn: ({ signal }) => loadProjects(signal),
    select: (projects) => projects.filter((project) => project.status === status),
    enabled: userId !== null,
    // Sin conexión el servicio responde con la copia guardada: la consulta no debe quedar en pausa.
    networkMode: 'always',
    // Esa copia cuenta como dato fresco: al volver la red se pide igual al servidor.
    refetchOnReconnect: 'always',
  });
}
