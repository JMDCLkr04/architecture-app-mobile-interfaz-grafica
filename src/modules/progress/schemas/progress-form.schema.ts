import { z } from 'zod';

const QUANTITY_PATTERN = /^\d+(\.\d{1,2})?$/;

export const progressFormSchema = z.object({
  budgetItemId: z.string().min(1, 'Selecciona un rubro'),
  quantity: z
    .string()
    .trim()
    .regex(QUANTITY_PATTERN, 'Ingresa una cantidad con hasta dos decimales')
    .transform(Number)
    .refine((quantity) => quantity > 0, 'Ingresa una cantidad mayor a cero'),
  recordedDate: z.iso.date('Usa una fecha válida con el formato AAAA-MM-DD'),
  notes: z.string().trim().transform((notes) => notes || undefined),
});

export type ProgressFormInput = z.input<typeof progressFormSchema>;
export type ProgressFormValues = z.output<typeof progressFormSchema>;
