import { useQuery } from '@tanstack/react-query';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { useSessionStore } from '@/lib/session';
import { loadAssignedProjects } from '@/modules/projects/services/assigned-projects.service';

export function useAssignedProjects() {
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useQuery({
    queryKey: projectKeys.assigned(userId),
    queryFn: ({ signal }) => loadAssignedProjects(signal),
    enabled: userId !== null,
    // Sin conexión el servicio responde con la copia guardada: la consulta no debe quedar en pausa.
    networkMode: 'always',
    // Esa copia cuenta como dato fresco: al volver la red se pide igual al servidor.
    refetchOnReconnect: 'always',
  });
}
