import type { z } from 'zod';

import type { recordableItemSchema } from '@/modules/progress/schemas/recordable-item.schema';

export type RecordableItem = z.infer<typeof recordableItemSchema>;

export interface RecordableItemsQuery {
  budgetItemId?: string;
  excludeProgressId?: string;
}

