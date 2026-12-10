import { z } from 'zod';

import { projectListItemSchema } from '@/modules/projects/schemas/project-list.schema';
import { residentContactSchema } from '@/modules/residents/schemas/resident.schema';

export const projectDetailSchema = projectListItemSchema.extend({
  resident: residentContactSchema.nullable(),
  client: z.string(),
  startDate: z.iso.date(),
  durationDays: z.number().int(),
  estimatedEndDate: z.iso.date(),
  totalBudget: z.number(),
  createdAt: z.iso.datetime(),
  // Las categorías del presupuesto se leen del resumen de avance; aquí solo hace falta saber si existe y su total.
  budget: z.object({ hasBudget: z.boolean(), total: z.number() }),
});

export const projectDetailResponseSchema = z.object({ data: projectDetailSchema });
