import Toast from 'react-native-toast-message';

import { clearUserData } from '@/lib/db/user-data.repository';
import { queryClient } from '@/lib/queryClient';
import { deleteStoredSession } from '@/lib/session/session.storage';

const LOGOUT_ERRORS = {
  sessionKept: 'No se pudo cerrar la sesión.',
  localDataKept: 'Cerraste sesión, pero no se pudieron borrar los proyectos guardados.',
} as const;

// Primero se borra el token: si eso falla, la sesión sigue abierta y no se toca nada más.
export async function signOut(userId: string, clearSessionState: () => void): Promise<void> {
  try {
    await deleteStoredSession();
  } catch {
    showLogoutError(LOGOUT_ERRORS.sessionKept);
    return;
  }

  clearSessionState();
  queryClient.clear();
  await clearUserData(userId).catch(() => showLogoutError(LOGOUT_ERRORS.localDataKept));
}

function showLogoutError(message: string): void {
  Toast.show({ type: 'error', text1: message });
}
