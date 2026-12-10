import { snapshotRepository } from '@/lib/offline/snapshot.repository';
import { queryClient } from '@/lib/query/query-client';
import { deleteStoredSession } from '@/lib/session/session.storage';
import { useSessionStore } from '@/lib/session/session.store';

// La sesión se vacía primero: si el botón y una respuesta 401 llaman a la vez, la segunda llamada no hace nada.
export async function logout(): Promise<void> {
  const { session, clear } = useSessionStore.getState();
  if (!session) return;

  clear();
  queryClient.clear();
  await deleteStoredSession();
  await snapshotRepository.clear(session.userId);
}
