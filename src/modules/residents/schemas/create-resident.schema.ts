import { z } from 'zod';

const PASSWORD_MIN_LENGTH = 6;
const PASSWORD_MAX_LENGTH = 50;
// Misma regla que el backend: mayúscula, minúscula y un número o símbolo.
const PASSWORD_PATTERN = /(?:(?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/;

export const createResidentSchema = z.object({
  fullName: z.string().trim().min(1, 'Ingresa el nombre completo'),
  email: z.string().trim().toLowerCase().pipe(z.email('Ingresa un correo válido')),
  password: z
    .string()
    .min(PASSWORD_MIN_LENGTH, `Mínimo ${PASSWORD_MIN_LENGTH} caracteres`)
    .max(PASSWORD_MAX_LENGTH, `Máximo ${PASSWORD_MAX_LENGTH} caracteres`)
    .regex(PASSWORD_PATTERN, 'Usa mayúscula, minúscula y un número'),
});

export type CreateResidentForm = z.input<typeof createResidentSchema>;
export type CreateResidentPayload = z.output<typeof createResidentSchema>;
