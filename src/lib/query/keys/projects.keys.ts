const all = ['projects'] as const;

export const projectKeys = {
  all,
  local: (userId: string | null) => [...all, userId, 'local'] as const,
  refresh: (userId: string | null) => [...all, userId, 'refresh'] as const,
  detail: (id: string) => [...all, 'detail', id] as const,
};
