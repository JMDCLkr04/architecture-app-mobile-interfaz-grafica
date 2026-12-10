import { create } from 'zustand';

import { isArchitect } from '@/lib/session/roles';
import { readStoredSession, saveStoredSession } from '@/lib/session/session.storage';
import type { Session } from '@/lib/session/session.schema';

interface SessionState {
  session: Session | null;
  isHydrated: boolean;
  hydrate: () => Promise<void>;
  signIn: (session: Session) => Promise<void>;
  clear: () => void;
}

// Quién tiene la sesión abierta ahora mismo. Vive en memoria; el teléfono la guarda en session.storage.
export const useSessionStore = create<SessionState>((set) => ({
  session: null,
  isHydrated: false,

  // Al abrir la app: recupera la sesión guardada en el teléfono.
  hydrate: async () => {
    const session = await readStoredSession().catch(() => null);
    set({ session, isHydrated: true });
  },

  // Al iniciar sesión: la guarda en el teléfono y luego en memoria.
  signIn: async (session) => {
    await saveStoredSession(session);
    set({ session });
  },

  clear: () => set({ session: null }),
}));

export function useUserId(): string | null {
  return useSessionStore((state) => state.session?.userId ?? null);
}

export function useIsArchitect(): boolean {
  return useSessionStore((state) => isArchitect(state.session?.roles ?? []));
}

// Lectura fuera de React, por ejemplo en servicios y en el cliente HTTP.
export function getSession(): Session | null {
  return useSessionStore.getState().session;
}

// Una descarga lenta puede terminar después de un logout o de un cambio de cuenta:
// antes de guardar su resultado se comprueba que la sesión siga siendo la misma.
export function isSameSession(session: Session, signal?: AbortSignal): boolean {
  if (signal?.aborted) return false;
  return getSession()?.token === session.token;
}
