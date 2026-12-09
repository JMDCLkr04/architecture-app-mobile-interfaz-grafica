import type { ProgressEntryFilters } from '@/modules/progress/interfaces/progress-entry.interface';

const all = ['progress'] as const;
const project = (userId: string | null, projectId: string) => [...all, userId, projectId] as const;
const entryLists = (userId: string | null, projectId: string) => [...project(userId, projectId), 'entries'] as const;

export const progressKeys = {
  all,
  project,
  summary: (userId: string | null, projectId: string) => [...project(userId, projectId), 'summary'] as const,
  financial: (userId: string | null, projectId: string) => [...project(userId, projectId), 'financial'] as const,
  filterOptions: (userId: string | null, projectId: string) =>
    [...project(userId, projectId), 'filter-options'] as const,
  entryLists,
  entries: (userId: string | null, projectId: string, filters: ProgressEntryFilters) =>
    [...entryLists(userId, projectId), filters] as const,
};
