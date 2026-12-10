import type { z } from 'zod';

import type { createProgressPayloadSchema } from '@/modules/progress/schemas/pending-progress.schema';

export type CreateProgressPayload = z.infer<typeof createProgressPayloadSchema>;

export type UpdateProgressPayload = Partial<Pick<CreateProgressPayload, 'quantity' | 'recordedAt' | 'notes'>> & {
  removedPhotoIds: string[];
};
