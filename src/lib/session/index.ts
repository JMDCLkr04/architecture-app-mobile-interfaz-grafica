import { configureLocalDataCleanup, useSessionStore } from '@/lib/session/session.store';
import type { Session } from '@/lib/session/session.store';

export { configureLocalDataCleanup, useSessionStore };
export type { Session };
export type { UserRole } from '@/lib/session/roles';
export { toUserRoles } from '@/lib/session/roles';
export { useIsArchitect } from '@/lib/session/useIsArchitect';

export function getSession(): Session | null {
  const { token, userId, roles, fullName, email } = useSessionStore.getState();

  return token && userId && fullName !== null && email !== null
    ? { token, userId, roles, fullName, email }
    : null;
}

export function isSameSession(session: Session, signal?: AbortSignal): boolean {
  if (signal?.aborted) return false;

  const current = getSession();

  return current?.userId === session.userId && current.token === session.token;
}
