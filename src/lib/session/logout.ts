import { clearUserData } from '@/lib/db/user-data.repository';
import { queryClient } from '@/lib/queryClient';
import { deleteStoredSession } from '@/lib/session/session.storage';
import { getSession, useSessionStore } from '@/lib/session/session.store';

// Cerrar sesión borra todo lo del usuario. Si se llama dos veces (botón y respuestas 401 a la vez),
// la segunda llamada ya no encuentra sesión y termina sin hacer nada.
export async function logout(): Promise<void> {
  const session = getSession();
  if (!session) return;

  useSessionStore.getState().clear(); // 1. La app pasa al login de inmediato.
  queryClient.clear();                // 2. Borra los datos en memoria de TanStack Query.
  await deleteStoredSession();        // 3. Borra la sesión guardada en el teléfono.
  await clearUserData(session.userId); // 4. Borra las obras guardadas en SQLite.
}
