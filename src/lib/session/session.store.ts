import * as SecureStore from 'expo-secure-store';
import Toast from 'react-native-toast-message';
import { create } from 'zustand';

import { removeSavedProjects } from '@/lib/db/project-list-writes.repository';
import { queryClient } from '@/lib/queryClient';
import { toUserRoles } from '@/lib/session/roles';
import type { UserRole } from '@/lib/session/roles';

export interface Session {
  token: string;
  userId: string;
  roles: UserRole[];
}

interface SessionState {
  token: string | null;
  userId: string | null;
  roles: UserRole[];
  isHydrated: boolean;
  setSession: (session: Session) => Promise<void>;
  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
}

const SESSION_KEY = 'session';
let pendingLogout: Promise<void> | undefined;

function readSession(value: string | null): Session | null {
  if (!value) return null;

  try {
    const session: unknown = JSON.parse(value);

    if (
      typeof session === 'object' && session !== null &&
      'token' in session && 'userId' in session &&
      typeof session.token === 'string' && session.token &&
      typeof session.userId === 'string' && session.userId
    ) {
      // Una sesión guardada antes de conocer los roles obliga a iniciar sesión de nuevo.
      const roles = 'roles' in session ? toUserRoles(session.roles) : null;
      return roles ? { token: session.token, userId: session.userId, roles } : null;
    }
  } catch {
    return null;
  }

  return null;
}

export const useSessionStore = create<SessionState>((set, get) => ({
  token: null,
  userId: null,
  roles: [],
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
        set({ token: null, userId: null, roles: [] });
        queryClient.clear();
        await removeSavedProjects(userId);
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
      set({
        token: session?.token ?? null,
        userId: session?.userId ?? null,
        roles: session?.roles ?? [],
        isHydrated: true,
      });
    } catch {
      set({ token: null, userId: null, roles: [], isHydrated: true });
    }
  },
}));
