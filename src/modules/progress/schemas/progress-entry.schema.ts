import { z } from 'zod';

import { pageMetadataSchema } from '@/lib/api/pagination.schema';
import { progressPhotoSchema } from '@/modules/progress/schemas/progress-photo.schema';

export const progressEntrySchema = z.object({
  id: z.string().min(1),
  budgetItem: z.object({
    id: z.string().min(1),
    code: z.string().nullable(),
    description: z.string(),
    unit: z.string(),
  }),
  recordedBy: z.object({ id: z.string(), fullName: z.string() }),
  quantity: z.number(),
  recordedAt: z.iso.datetime(),
  notes: z.string().nullable(),
  latitude: z.number().nullable(),
  longitude: z.number().nullable(),
  photos: z.array(progressPhotoSchema),
});

export const progressEntryResponseSchema = z.object({ data: progressEntrySchema });

export const progressEntryPageResponseSchema = z.object({
  data: z.array(progressEntrySchema),
  metadata: pageMetadataSchema,
});
