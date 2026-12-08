import { create } from 'zustand';

import { signOut } from '@/lib/session/logout';
import { readStoredSession, saveStoredSession } from '@/lib/session/session.storage';
import type { UserRole } from '@/lib/session/roles';
import type { Session } from '@/lib/session/session.interface';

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

const SIGNED_OUT = { token: null, userId: null, roles: [], fullName: null, email: null };

// Varias llamadas a logout a la vez (botón e interceptor 401) comparten la misma promesa.
let pendingLogout: Promise<void> | undefined;

export const useSessionStore = create<SessionState>((set, get) => ({
  ...SIGNED_OUT,
  isHydrated: false,

  setSession: async (session) => {
    if (pendingLogout) await pendingLogout;
    await saveStoredSession(session);
    set(session);
  },

  logout: () => {
    if (pendingLogout) return pendingLogout;
    const { userId } = get();
    if (!userId) return Promise.resolve();

    pendingLogout = signOut(userId, () => set(SIGNED_OUT)).finally(() => {
      pendingLogout = undefined;
    });
    return pendingLogout;
  },

  hydrate: async () => {
    const session = await readStoredSession().catch(() => null);
    set({ ...(session ?? SIGNED_OUT), isHydrated: true });
  },
}));
