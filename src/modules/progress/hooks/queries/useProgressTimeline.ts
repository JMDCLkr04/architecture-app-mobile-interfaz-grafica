import { useProgressEntries } from '@/modules/progress/hooks/queries/useProgressEntries';
import { groupEntriesByDay } from '@/modules/progress/utils/group-entries-by-day';
import type { ProgressEntry, ProgressEntryFilters } from '@/modules/progress/interfaces/progress-entry.interface';

const groupByToday = (entries: ProgressEntry[]) => groupEntriesByDay(entries, new Date());

export function useProgressTimeline(projectId: string, filters: ProgressEntryFilters) {
  return useProgressEntries(projectId, filters, groupByToday);
}
