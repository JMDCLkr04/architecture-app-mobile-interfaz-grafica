import { getDatabase } from '@/lib/db';
import { toPendingProgressList } from '@/modules/progress/utils/pending-progress.mapper';
import type { ProgressOutbox } from '@/modules/progress/interfaces/pending-progress.interface';

const SELECT_ENTRIES = `SELECT id, project_id, item_label, payload, photo_uris, status, error_message, created_at
  FROM progress_outbox`;

export const progressOutboxRepository: ProgressOutbox = {
  async add(userId, entry) {
    const db = await getDatabase();
    await db.runAsync(
      `INSERT INTO progress_outbox (id, owner_id, project_id, item_label, payload, photo_uris, status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, 'pending', ?)`,
      entry.id,
      userId,
      entry.projectId,
      entry.itemLabel,
      JSON.stringify(entry.payload),
      JSON.stringify(entry.photoUris),
      Date.now(),
    );
  },

  async listPending(userId) {
    const db = await getDatabase();
    const rows = await db.getAllAsync<unknown>(
      `${SELECT_ENTRIES} WHERE owner_id = ? AND status = 'pending' ORDER BY created_at`,
      userId,
    );
    return toPendingProgressList(rows);
  },

  async listByProject(userId, projectId) {
    const db = await getDatabase();
    const rows = await db.getAllAsync<unknown>(
      `${SELECT_ENTRIES} WHERE owner_id = ? AND project_id = ? ORDER BY created_at`,
      userId,
      projectId,
    );
    return toPendingProgressList(rows);
  },

  async countByOwner(userId) {
    const db = await getDatabase();
    const row = await db.getFirstAsync<{ total: number }>(
      'SELECT COUNT(*) AS total FROM progress_outbox WHERE owner_id = ?',
      userId,
    );
    return row?.total ?? 0;
  },

  async markFailed(id, errorMessage) {
    const db = await getDatabase();
    await db.runAsync("UPDATE progress_outbox SET status = 'failed', error_message = ? WHERE id = ?", errorMessage, id);
  },

  async remove(id) {
    const db = await getDatabase();
    await db.runAsync('DELETE FROM progress_outbox WHERE id = ?', id);
  },
};
