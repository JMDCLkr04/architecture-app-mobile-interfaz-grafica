const all = ['budget'] as const;

export const budgetKeys = {
  all,
  item: (userId: string | null, projectId: string, budgetItemId: string) =>
    [...all, userId, projectId, 'item', budgetItemId] as const,
};
