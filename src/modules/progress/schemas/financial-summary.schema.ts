import { z } from 'zod';

export const financialCategorySchema = z.object({
  id: z.string().min(1),
  name: z.string(),
  budgetedAmount: z.number(),
  executedAmount: z.number(),
  executedPercent: z.number(),
});

export const financialSummarySchema = z.object({
  budgetedAmount: z.number(),
  executedAmount: z.number(),
  executedPercent: z.number(),
  categories: z.array(financialCategorySchema),
});

export const financialSummaryResponseSchema = z.object({ data: financialSummarySchema });
