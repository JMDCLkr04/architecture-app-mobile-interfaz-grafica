import type { z } from 'zod';

import type {
  progressSummaryCategorySchema,
  progressSummaryItemSchema,
  progressSummarySchema,
} from '@/modules/progress/schemas/progress-summary.schema';

export type ProgressSummaryItem = z.infer<typeof progressSummaryItemSchema>;
export type ProgressSummaryCategory = z.infer<typeof progressSummaryCategorySchema>;
export type ProgressSummary = z.infer<typeof progressSummarySchema>;
