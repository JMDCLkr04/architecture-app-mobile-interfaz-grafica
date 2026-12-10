import { z } from 'zod';

export const progressFilterOptionsSchema = z.object({
  categories: z.array(z.object({ id: z.string().min(1), name: z.string() })),
  budgetItems: z.array(z.object({ id: z.string().min(1), categoryId: z.string().min(1), description: z.string() })),
  // Solo llega al arquitecto: el residente no filtra por quién registró.
  authors: z.array(z.object({ id: z.string().min(1), fullName: z.string() })).optional(),
});

export const progressFilterOptionsResponseSchema = z.object({ data: progressFilterOptionsSchema });
