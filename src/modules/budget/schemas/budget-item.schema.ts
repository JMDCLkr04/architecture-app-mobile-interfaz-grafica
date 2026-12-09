import { z } from 'zod';

export const budgetItemSchema = z.object({
  id: z.string().min(1),
  code: z.string().nullable(),
  description: z.string(),
  unit: z.string(),
});

export const budgetItemResponseSchema = z.object({ data: budgetItemSchema });
