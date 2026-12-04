import * as SecureStore from 'expo-secure-store';
import { create } from 'zustand';

import { queryClient } from '@/lib/queryClient';

export interface Session {
  token: string;
  userId: string;
}

interface SessionState {
  token: string | null;
  userId: string | null;
  isHydrated: boolean;
  setSession: (session: Session) => Promise<void>;
  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
}

const SESSION_KEY = 'session';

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
      return { token: session.token, userId: session.userId };
    }
  } catch {
    return null;
  }

  return null;
}

export const useSessionStore = create<SessionState>((set) => ({
  token: null,
  userId: null,
  isHydrated: false,

  setSession: async (session) => {
    await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
    set(session);
  },

  logout: async () => {
    await SecureStore.deleteItemAsync(SESSION_KEY);
    set({ token: null, userId: null });
    queryClient.clear();
  },

  hydrate: async () => {
    try {
      const session = readSession(await SecureStore.getItemAsync(SESSION_KEY));
      set({
        token: session?.token ?? null,
        userId: session?.userId ?? null,
        isHydrated: true,
      });
    } catch {
      set({ token: null, userId: null, isHydrated: true });
    }
  },
}));
