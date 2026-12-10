import { z } from 'zod';

const previewItemSchema = z.object({
  code: z.string().nullable(),
  description: z.string(),
  unit: z.string(),
  quantity: z.number(),
  unitPrice: z.number(),
  total: z.number(),
});

export const budgetPreviewSchema = z.object({
  categories: z.array(z.object({
    name: z.string(),
    subtotal: z.number(),
    items: z.array(previewItemSchema),
  })),
  summary: z.object({ categories: z.number(), items: z.number(), total: z.number() }),
  warnings: z.array(z.string()),
});

export const budgetPreviewResponseSchema = z.object({ data: budgetPreviewSchema });
