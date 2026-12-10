import type { SessionState } from '@/lib/session/session.store';

export const selectUserId = (state: SessionState): string | null => state.session?.userId ?? null;

export const selectIsArchitect = (state: SessionState): boolean =>
  state.session?.roles.includes('architect') ?? false;
