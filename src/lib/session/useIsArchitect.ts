import { isArchitect } from '@/lib/session/roles';
import { useSessionStore } from '@/lib/session/session.store';

export function useIsArchitect(): boolean {
  return useSessionStore((state) => isArchitect(state.roles));
}
