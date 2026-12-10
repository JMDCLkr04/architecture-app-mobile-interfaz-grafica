import { z } from 'zod';

import { projectListItemSchema } from '@/modules/projects/schemas/project-list.schema';
import { residentContactSchema } from '@/modules/residents/schemas/resident.schema';

const budgetItemSchema = z.object({
  id: z.string(),
  code: z.string().nullable(),
  description: z.string(),
  unit: z.string(),
  quantity: z.number(),
  unitPrice: z.number(),
  total: z.number(),
});

const budgetCategorySchema = z.object({
  id: z.string(),
  name: z.string(),
  subtotal: z.number(),
  items: z.array(budgetItemSchema),
});

export const projectDetailSchema = projectListItemSchema.extend({
  resident: residentContactSchema.nullable(),
  client: z.string(),
  startDate: z.iso.date(),
  durationDays: z.number().int(),
  estimatedEndDate: z.iso.date(),
  totalBudget: z.number(),
  createdAt: z.iso.datetime(),
  budget: z.object({
    hasBudget: z.boolean(),
    total: z.number(),
    categories: z.array(budgetCategorySchema),
  }),
});

export const projectDetailResponseSchema = z.object({ data: projectDetailSchema });
