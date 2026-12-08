import { z } from 'zod';

export const financialCategorySchema = z.object({
  id: z.string().min(1),
  name: z.string(),
  budgetedAmount: z.number(),
  executedAmount: z.number(),
  executedPercent: z.number(),
});

export const overBudgetItemSchema = z.object({
  budgetItemId: z.string().min(1),
  code: z.string().nullable(),
  description: z.string(),
  unit: z.string(),
  plannedQuantity: z.number(),
  executedQuantity: z.number(),
  progressPercent: z.number(),
  extraAmount: z.number(),
});

export const executionPointSchema = z.object({
  date: z.string().min(1),
  executedAmount: z.number(),
  cumulativeAmount: z.number(),
});

export const financialSummarySchema = z.object({
  budgetedAmount: z.number(),
  executedAmount: z.number(),
  executedPercent: z.number(),
  categories: z.array(financialCategorySchema),
  overBudgetItems: z.array(overBudgetItemSchema),
  timeline: z.array(executionPointSchema),
});

export const financialSummaryResponseSchema = z.object({ data: financialSummarySchema });
