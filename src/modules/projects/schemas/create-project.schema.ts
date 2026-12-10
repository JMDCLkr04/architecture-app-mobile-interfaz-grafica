import { z } from 'zod';

export const createProjectSchema = z.object({
  name: z.string().trim().min(2, 'Ingresa al menos dos caracteres'),
  location: z.string().trim().min(2, 'Ingresa al menos dos caracteres'),
  client: z.string().trim().min(2, 'Ingresa al menos dos caracteres'),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Selecciona una fecha'),
  durationDays: z
    .string()
    .regex(/^\d+$/, 'Ingresa un número entero')
    .transform(Number)
    .refine(Number.isSafeInteger, 'Ingresa un plazo válido')
    .refine((days) => days >= 1, 'Ingresa al menos un día'),
  totalBudget: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/, 'Ingresa un monto con hasta dos decimales')
    .transform(Number)
    .refine(Number.isFinite, 'Ingresa un monto válido'),
});

export type CreateProjectForm = z.input<typeof createProjectSchema>;

export const createProjectResponseSchema = z.object({
  data: z.object({ id: z.string().min(1) }),
  message: z.string(),
});

export type CreateProjectResponse = z.infer<typeof createProjectResponseSchema>;
