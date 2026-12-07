import type { z } from 'zod';

import type { progressSummaryItemSchema } from '@/modules/progress/schemas/progress-summary.schema';

export type ProgressSummaryItem = z.infer<typeof progressSummaryItemSchema>;

export interface ProgressSummary {
  items: ProgressSummaryItem[];
}
