import { z } from 'zod';

export const pageMetadataSchema = z.object({
  page: z.number().int(),
  totalPages: z.number().int(),
});
