import { z } from 'zod';

export const progressSummaryItemSchema = z.object({
  budgetItemId: z.string().min(1),
  code: z.string().nullable(),
  description: z.string(),
  unit: z.string(),
  plannedQuantity: z.number(),
  executedQuantity: z.number(),
  remainingQuantity: z.number(),
  progressPercent: z.number(),
});

export const progressSummaryResponseSchema = z.object({
  data: z.object({ items: z.array(progressSummaryItemSchema) }),
});
