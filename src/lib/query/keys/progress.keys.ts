import type { ProgressEntryFilters } from '@/modules/progress/interfaces/progress-entry.interface';
import type { RecordableItemsQuery } from '@/modules/progress/interfaces/recordable-item.interface';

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
  recordableItems: (userId: string | null, projectId: string, query: RecordableItemsQuery) =>
    [...project(userId, projectId), 'recordable-items', query] as const,
  entry: (userId: string | null, projectId: string, progressId: string) =>
    [...project(userId, projectId), 'entry', progressId] as const,
  pending: (userId: string | null, projectId: string) => [...project(userId, projectId), 'pending'] as const,
  pendingCount: (userId: string | null) => [...all, userId, 'pending-count'] as const,
  entries: (userId: string | null, projectId: string, filters: ProgressEntryFilters) =>
    [...entryLists(userId, projectId), filters] as const,
};
