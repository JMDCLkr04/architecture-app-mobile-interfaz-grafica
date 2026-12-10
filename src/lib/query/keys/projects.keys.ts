const all = ['projects'] as const;

export const projectKeys = {
  all,
  list: (userId: string | null) => [...all, userId, 'list'] as const,
  assigned: (userId: string | null) => [...all, userId, 'assigned'] as const,
  overview: (userId: string | null) => [...all, userId, 'overview'] as const,
  detail: (userId: string | null, id: string) => [...all, userId, 'detail', id] as const,
};
