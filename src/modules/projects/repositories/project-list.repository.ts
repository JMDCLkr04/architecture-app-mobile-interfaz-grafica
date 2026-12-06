import { getDatabase } from '@/lib/db';
import { mapProjectListRows } from '@/modules/projects/utils/project-list.mapper';
import type { ProjectListRepository } from '@/modules/projects/interfaces/project-list.interface';
import type { SQLiteDatabase } from 'expo-sqlite';

const WRITE_DISCARDED = Symbol('write discarded');
let pendingWrite = Promise.resolve();

async function runWrite(
  canWrite: () => boolean,
  operation: (db: SQLiteDatabase) => Promise<void>,
): Promise<boolean> {
  try {
    const db = await getDatabase();
    if (!canWrite()) return false;

    await db.withExclusiveTransactionAsync(async (transaction) => {
      if (!canWrite()) throw WRITE_DISCARDED;
      await operation(transaction);
      if (!canWrite()) throw WRITE_DISCARDED;
    });
    return true;
  } catch (error) {
    if (error === WRITE_DISCARDED) return false;
    throw new Error('No se pudo actualizar la lista guardada.', { cause: error });
  }
}

function queueWrite(
  canWrite: () => boolean,
  operation: (db: SQLiteDatabase) => Promise<void>,
): Promise<boolean> {
  const write = pendingWrite.then(() => runWrite(canWrite, operation));
  pendingWrite = write.then(() => undefined, () => undefined);
  return write;
}

export const projectListRepository: ProjectListRepository = {
  async read(userId, status) {
    try {
      const db = await getDatabase();
      const rows = await db.getAllAsync<unknown>(
        `SELECT d.refreshed_at, p.id, p.name, p.location, p.status
         FROM project_list_downloads AS d
         LEFT JOIN projects AS p
           ON p.owner_id = d.owner_id AND p.is_active = 1 AND (? IS NULL OR p.status = ?)
         WHERE d.owner_id = ?
         ORDER BY p.created_at DESC, p.list_position ASC, p.id DESC`,
        status ?? null,
        status ?? null,
        userId,
      );

      return mapProjectListRows(rows);
    } catch (error) {
      throw new Error('No se pudieron leer los proyectos guardados.', { cause: error });
    }
  },

  async readSyncSince(userId) {
    return readCheckpoint(await getDatabase(), userId);
  },

  async applyChanges(userId, since, batch, canWrite) {
    const lastSyncedAt = Date.now();
    const written = await queueWrite(canWrite, async (db) => {
      if (await readCheckpoint(db, userId) !== since) throw WRITE_DISCARDED;

      if (batch.mode === 'full') {
        await db.runAsync('UPDATE projects SET is_active = 0 WHERE owner_id = ? AND is_active = 1', userId);
      }

      for (const project of batch.projects) {
        await db.runAsync(
          `INSERT INTO projects (owner_id, id, name, location, status, list_position, is_active, created_at)
           VALUES (?, ?, ?, ?, ?, 0, ?, ?)
           ON CONFLICT(owner_id, id) DO UPDATE SET name = excluded.name,
             location = excluded.location, status = excluded.status, list_position = 0,
             is_active = excluded.is_active, created_at = excluded.created_at`,
          userId, project.id, project.name, project.location, project.status,
          Number(project.isActive), Date.parse(project.createdAt),
        );
      }

      await db.runAsync(
        `INSERT INTO project_list_downloads (owner_id, refreshed_at, sync_since) VALUES (?, ?, ?)
         ON CONFLICT(owner_id) DO UPDATE SET refreshed_at = excluded.refreshed_at,
           sync_since = excluded.sync_since`,
        userId, lastSyncedAt, batch.nextSince,
      );
    });

    return written ? lastSyncedAt : null;
  },

  remove(userId, canWrite) {
    return queueWrite(canWrite, async (db) => {
      await db.runAsync('DELETE FROM projects WHERE owner_id = ?', userId);
      await db.runAsync('DELETE FROM project_list_downloads WHERE owner_id = ?', userId);
    });
  },
};

async function readCheckpoint(db: SQLiteDatabase, userId: string): Promise<string | null> {
  const download = await db.getFirstAsync<{ sync_since: string | null }>(
    'SELECT sync_since FROM project_list_downloads WHERE owner_id = ?', userId,
  );
  return download?.sync_since ?? null;
}
