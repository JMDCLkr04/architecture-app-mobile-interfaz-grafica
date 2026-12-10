import { z } from 'zod';

export const recordableItemSchema = z.object({
  id: z.string().min(1),
  code: z.string().nullable(),
  description: z.string(),
  unit: z.string(),
  remainingQuantity: z.number(),
});

export const recordableItemListSchema = z.array(recordableItemSchema);

export const recordableItemListResponseSchema = z.object({ data: recordableItemListSchema });
