import { z } from 'zod';

export const assignResidentSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email('Ingresa un correo válido')),
});

export type AssignResidentForm = z.input<typeof assignResidentSchema>;
export type AssignResidentPayload = z.output<typeof assignResidentSchema>;
