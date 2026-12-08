const all = ['projects'] as const;
const localLists = (userId: string | null) => [...all, userId, 'local'] as const;

export const projectKeys = {
  all,
  localLists,
  local: (userId: string | null, status?: string) => [...localLists(userId), status ?? 'all'] as const,
  refresh: (userId: string | null) => [...all, userId, 'refresh'] as const,
  assigned: (userId: string | null) => [...all, userId, 'assigned'] as const,
  overview: (userId: string | null) => [...all, userId, 'overview'] as const,
  detail: (id: string) => [...all, 'detail', id] as const,
};
