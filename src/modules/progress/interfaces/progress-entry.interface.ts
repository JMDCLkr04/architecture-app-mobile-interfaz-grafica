import type { z } from 'zod';

import type { progressEntrySchema } from '@/modules/progress/schemas/progress-entry.schema';

export type ProgressEntry = z.infer<typeof progressEntrySchema>;

export interface ProgressEntryFilters {
  from?: string;
  to?: string;
}

export interface ProgressEntryPage {
  entries: ProgressEntry[];
  page: number;
  totalPages: number;
}

export interface ProgressEntryQuery {
  page: number;
  limit: number;
  from?: string;
  to?: string;
}
