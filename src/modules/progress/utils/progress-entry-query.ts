import type { ProgressEntryFilters, ProgressEntryQuery } from '@/modules/progress/interfaces/progress-entry.interface';

export const PROGRESS_PAGE_SIZE = 20;

export function toProgressEntryQuery(filters: ProgressEntryFilters, page: number): ProgressEntryQuery {
  return { ...filters, page, limit: PROGRESS_PAGE_SIZE };
}
