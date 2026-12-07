import { z } from 'zod';

export const projectMutationResponseSchema = z.object({ message: z.string() });
