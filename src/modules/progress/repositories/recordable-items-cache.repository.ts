import { z } from 'zod';

import { getDatabase } from '@/lib/db';
import { parseStoredJson } from '@/lib/db/stored-json';
import { recordableItemSchema } from '@/modules/progress/schemas/recordable-item.schema';
import type { RecordableItemsCache } from '@/modules/progress/interfaces/recordable-item.interface';

const storedItemsSchema = z.array(recordableItemSchema);

export const recordableItemsCacheRepository: RecordableItemsCache = {
  async read(userId, projectId) {
    const db = await getDatabase();
    const row = await db.getFirstAsync<{ items: string }>(
      'SELECT items FROM recordable_items_cache WHERE owner_id = ? AND project_id = ?',
      userId,
      projectId,
    );
    if (!row) return null;

    // Una copia dañada se trata como ausente: la próxima descarga la reemplaza.
    const parsed = storedItemsSchema.safeParse(parseStoredJson(row.items));
    return parsed.success ? parsed.data : null;
  },

  async save(userId, projectId, items) {
    const db = await getDatabase();
    await db.runAsync(
      `INSERT INTO recordable_items_cache (owner_id, project_id, items, saved_at) VALUES (?, ?, ?, ?)
       ON CONFLICT(owner_id, project_id) DO UPDATE SET items = excluded.items, saved_at = excluded.saved_at`,
      userId,
      projectId,
      JSON.stringify(items),
      Date.now(),
    );
  },
};
