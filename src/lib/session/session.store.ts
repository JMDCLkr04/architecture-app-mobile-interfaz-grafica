import { create } from 'zustand';

import { readStoredSession, saveStoredSession } from '@/lib/session/session.storage';
import type { Session } from '@/lib/session/session.schema';

export interface SessionState {
  session: Session | null;
  isHydrated: boolean;
  hydrate: () => Promise<void>;
  signIn: (session: Session) => Promise<void>;
  clear: () => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  session: null,
  isHydrated: false,

  hydrate: async () => {
    const session = await readStoredSession().catch(() => null);
    set({ session, isHydrated: true });
  },

  signIn: async (session) => {
    await saveStoredSession(session);
    set({ session });
  },

  clear: () => set({ session: null }),
}));

// Una descarga lenta puede terminar después de un logout o de un cambio de cuenta:
// antes de guardar su resultado se comprueba que la sesión siga siendo la misma.
export function isSameSession(session: Session, signal?: AbortSignal): boolean {
  if (signal?.aborted) return false;
  return useSessionStore.getState().session?.token === session.token;
}
