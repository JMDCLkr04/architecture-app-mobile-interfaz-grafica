const all = ['progress'] as const;
const project = (userId: string | null, projectId: string) => [...all, userId, projectId] as const;

export const progressKeys = {
  all,
  project,
  summary: (userId: string | null, projectId: string) => [...project(userId, projectId), 'summary'] as const,
};
