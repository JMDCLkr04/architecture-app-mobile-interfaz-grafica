import { useSessionStore } from '@/lib/session/session.store';
import type { Session } from '@/lib/session/session.store';

export { useSessionStore };
export type { Session };

export function getSession(): Session | null {
  const { token, userId } = useSessionStore.getState();

  return token && userId ? { token, userId } : null;
}

export function isSameSession(session: Session, signal?: AbortSignal): boolean {
  if (signal?.aborted) return false;

  const current = getSession();

  return current?.userId === session.userId && current.token === session.token;
}
