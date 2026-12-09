const all = ['residents'] as const;

export const residentKeys = {
  all,
  list: (userId: string | null) => [...all, userId, 'list'] as const,
  available: (userId: string | null) => [...all, userId, 'available'] as const,
  detail: (userId: string | null, residentId: string) => [...all, userId, 'detail', residentId] as const,
  activity: (userId: string | null, residentId: string) => [...all, userId, 'activity', residentId] as const,
};
