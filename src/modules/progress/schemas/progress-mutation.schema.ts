import { z } from 'zod';

export const progressMutationResponseSchema = z.object({ message: z.string() });
