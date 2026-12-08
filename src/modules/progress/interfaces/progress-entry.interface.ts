import type { z } from 'zod';

import type { progressEntrySchema } from '@/modules/progress/schemas/progress-entry.schema';

export type ProgressEntry = z.infer<typeof progressEntrySchema>;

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

export type ProgressEntryQuery = Omit<ProgressEntryFilters, 'from' | 'to'> & {
  page: number;
  limit: number;
  from?: string;
  to?: string;
};

export interface ProgressDaySection {
  title: string;
  data: ProgressEntry[];
}
