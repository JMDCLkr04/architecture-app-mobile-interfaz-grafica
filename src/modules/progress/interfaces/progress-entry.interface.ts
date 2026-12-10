import type { z } from 'zod';

import type { progressEntrySchema } from '@/modules/progress/schemas/progress-entry.schema';

export type ProgressEntry = z.infer<typeof progressEntrySchema>;

// from y to son fechas de calendario AAAA-MM-DD; el backend las toma como días completos de la obra.
export interface ProgressEntryFilters {
  budgetItemId?: string;
  categoryId?: string;
  recordedById?: string;
  from?: string;
  to?: string;
}

export interface ProgressEntryPage {
  entries: ProgressEntry[];
  page: number;
  totalPages: number;
}

export type ProgressEntryQuery = ProgressEntryFilters & {
  page: number;
  limit: number;
};

export interface ProgressDaySection {
  title: string;
  data: ProgressEntry[];
}
