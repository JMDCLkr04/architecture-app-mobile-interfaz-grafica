import * as SecureStore from 'expo-secure-store';
import Toast from 'react-native-toast-message';
import { create } from 'zustand';

import { queryClient } from '@/lib/queryClient';
import { toUserRoles } from '@/lib/session/roles';
import type { UserRole } from '@/lib/session/roles';

export interface Session {
  token: string;
  userId: string;
  roles: UserRole[];
  fullName: string;
  email: string;
}

interface SessionState {
  token: string | null;
  userId: string | null;
  roles: UserRole[];
  fullName: string | null;
  email: string | null;
  isHydrated: boolean;
  setSession: (session: Session) => Promise<void>;
  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
}

const SESSION_KEY = 'session';
const SIGNED_OUT = { token: null, userId: null, roles: [], fullName: null, email: null };
let pendingLogout: Promise<void> | undefined;

type LocalDataCleanup = (userId: string) => Promise<unknown>;
let clearLocalData: LocalDataCleanup = async () => undefined;

// La raíz de la app indica qué datos locales borrar al cerrar sesión: así la sesión no depende de cada feature.
export function configureLocalDataCleanup(cleanup: LocalDataCleanup): void {
  clearLocalData = cleanup;
}

function readSession(value: string | null): Session | null {
  if (!value) return null;

  try {
    const session: unknown = JSON.parse(value);

    if (
      typeof session === 'object' && session !== null &&
      'token' in session && 'userId' in session &&
      typeof session.token === 'string' && session.token &&
      typeof session.userId === 'string' && session.userId &&
      'fullName' in session && typeof session.fullName === 'string' &&
      'email' in session && typeof session.email === 'string'
    ) {
      // Una sesión guardada antes de conocer roles y perfil obliga a iniciar sesión de nuevo.
      const roles = 'roles' in session ? toUserRoles(session.roles) : null;
      if (!roles) return null;

      return { token: session.token, userId: session.userId, roles, fullName: session.fullName, email: session.email };
    }
  } catch {
    return null;
  }

  return null;
}

export const useSessionStore = create<SessionState>((set, get) => ({
  ...SIGNED_OUT,
  isHydrated: false,

  setSession: async (session) => {
    if (pendingLogout) await pendingLogout;
    await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
    set(session);
  },

  logout: () => {
    if (pendingLogout) return pendingLogout;
    const { userId } = get();
    if (!userId) return Promise.resolve();

    pendingLogout = SecureStore.deleteItemAsync(SESSION_KEY)
      .then(async () => {
        set(SIGNED_OUT);
        queryClient.clear();
        await clearLocalData(userId);
      })
      .catch(() => {
        const message = get().token
          ? 'No se pudo cerrar la sesión.'
          : 'Cerraste sesión, pero no se pudieron borrar los proyectos guardados.';
        Toast.show({ type: 'error', text1: message });
      })
      .finally(() => { pendingLogout = undefined; });

    return pendingLogout;
  },

  hydrate: async () => {
    try {
      const session = readSession(await SecureStore.getItemAsync(SESSION_KEY));
      set({ ...(session ?? SIGNED_OUT), isHydrated: true });
    } catch {
      set({ ...SIGNED_OUT, isHydrated: true });
    }
  },
}));
