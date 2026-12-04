const all = ['projects'] as const;

export const projectKeys = {
  all,
  list: (status?: string) => [...all, status] as const,
  detail: (id: string) => [...all, 'detail', id] as const,
};
