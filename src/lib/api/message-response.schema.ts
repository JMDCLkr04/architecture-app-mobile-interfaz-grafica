import { z } from 'zod';

// Respuesta de las operaciones que solo confirman con un mensaje.
export const messageResponseSchema = z.object({ message: z.string() });

export type MessageResponse = z.infer<typeof messageResponseSchema>;
