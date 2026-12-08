import type { ProgressEntryFilters, ProgressEntryQuery } from '@/modules/progress/interfaces/progress-entry.interface';
import { endOfLocalDay, startOfLocalDay } from '@/modules/progress/utils/progress-date';

export const PROGRESS_PAGE_SIZE = 20;

export function toProgressEntryQuery(
  { from, to, ...filters }: ProgressEntryFilters,
  page: number,
): ProgressEntryQuery {
  return {
    ...filters,
    page,
    limit: PROGRESS_PAGE_SIZE,
    from: from ? startOfLocalDay(from) : undefined,
    to: to ? endOfLocalDay(to) : undefined,
  };
}
