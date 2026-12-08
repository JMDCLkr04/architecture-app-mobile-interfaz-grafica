import { z } from 'zod';

import { projectStatusSchema } from '@/modules/projects/schemas/project-list.schema';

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

export const progressSummaryCategorySchema = z.object({
  id: z.string().min(1),
  name: z.string(),
  progressPercent: z.number(),
  items: z.array(progressSummaryItemSchema),
});

export const progressSummarySchema = z.object({
  project: z.object({
    id: z.string().min(1),
    name: z.string(),
    location: z.string(),
    status: projectStatusSchema,
  }),
  progressPercent: z.number(),
  categories: z.array(progressSummaryCategorySchema),
});

export const progressSummaryResponseSchema = z.object({ data: progressSummarySchema });
