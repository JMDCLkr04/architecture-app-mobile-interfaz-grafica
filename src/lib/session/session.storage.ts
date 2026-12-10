import * as SecureStore from 'expo-secure-store';

import { sessionSchema } from '@/lib/session/session.schema';
import type { Session } from '@/lib/session/session.schema';

const SESSION_KEY = 'session';

// Lo guardado puede venir de una versión anterior de la app o estar dañado: se valida antes de usarlo.
export async function readStoredSession(): Promise<Session | null> {
  const stored = await SecureStore.getItemAsync(SESSION_KEY);
  if (!stored) return null;

  try {
    const parsed = sessionSchema.safeParse(JSON.parse(stored));
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
}

export function saveStoredSession(session: Session): Promise<void> {
  return SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
}

export function deleteStoredSession(): Promise<void> {
  return SecureStore.deleteItemAsync(SESSION_KEY);
}
