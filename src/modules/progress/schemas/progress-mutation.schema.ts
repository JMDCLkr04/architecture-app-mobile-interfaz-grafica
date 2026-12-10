import { z } from 'zod';

export const progressMutationResponseSchema = z.object({ message: z.string() });

export const progressCreatedResponseSchema = z.object({
  message: z.string(),
  data: z.object({ id: z.string().min(1) }),
});
