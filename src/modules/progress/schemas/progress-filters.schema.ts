import { z } from 'zod';

const optionalDate = z
  .string()
  .trim()
  .transform((value) => value || undefined)
  .pipe(z.iso.date('Usa el formato AAAA-MM-DD').optional());

export const progressFiltersSchema = z
  .object({ from: optionalDate, to: optionalDate })
  .refine(({ from, to }) => !from || !to || from <= to, {
    message: 'La fecha inicial debe ser anterior o igual a la final',
    path: ['to'],
  });

export type ProgressFiltersInput = z.input<typeof progressFiltersSchema>;
