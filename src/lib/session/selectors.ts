import type { SessionState } from '@/lib/session/session.store';

export const selectIsArchitect = (state: SessionState): boolean =>
  state.session?.roles.includes('architect') ?? false;
