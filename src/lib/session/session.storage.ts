import * as SecureStore from 'expo-secure-store';

import { parseStoredSession } from '@/lib/session/session.schema';
import type { Session } from '@/lib/session/session.interface';

const SESSION_KEY = 'session';

export async function readStoredSession(): Promise<Session | null> {
  return parseStoredSession(await SecureStore.getItemAsync(SESSION_KEY));
}

export function saveStoredSession(session: Session): Promise<void> {
  return SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
}

export function deleteStoredSession(): Promise<void> {
  return SecureStore.deleteItemAsync(SESSION_KEY);
}
