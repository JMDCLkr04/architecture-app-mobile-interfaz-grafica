import { getDatabase } from '@/lib/db';
import { mapProjectListRows } from '@/modules/projects/utils/project-list.mapper';
import type { ProjectListRepository } from '@/modules/projects/interfaces/project-list.interface';
import type { SQLiteDatabase } from 'expo-sqlite';

const SESSION_CHANGED = Symbol('session changed');
let pendingWrite = Promise.resolve();

async function runWrite(
  canWrite: () => boolean,
  operation: (db: SQLiteDatabase) => Promise<void>,
): Promise<boolean> {
  try {
    const db = await getDatabase();
    if (!canWrite()) return false;

    await db.withExclusiveTransactionAsync(async (transaction) => {
      if (!canWrite()) throw SESSION_CHANGED;
      await operation(transaction);
      if (!canWrite()) throw SESSION_CHANGED;
    });
    return true;
  } catch (error) {
    if (error === SESSION_CHANGED) return false;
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
         LEFT JOIN projects AS p ON p.owner_id = d.owner_id AND (? IS NULL OR p.status = ?)
         WHERE d.owner_id = ?
         ORDER BY p.list_position`,
        status ?? null,
        status ?? null,
        userId,
      );

      return mapProjectListRows(rows);
    } catch (error) {
      throw new Error('No se pudieron leer los proyectos guardados.', { cause: error });
    }
  },

  async replace(userId, projects, canWrite) {
    const lastSyncedAt = Date.now();
    const written = await queueWrite(canWrite, async (db) => {
      await db.runAsync('DELETE FROM projects WHERE owner_id = ?', userId);

      for (const [position, project] of projects.entries()) {
        await db.runAsync(
          `INSERT INTO projects (owner_id, id, name, location, status, list_position)
           VALUES (?, ?, ?, ?, ?, ?)`,
          userId, project.id, project.name, project.location, project.status, position,
        );
      }

      await db.runAsync(
        `INSERT INTO project_list_downloads (owner_id, refreshed_at) VALUES (?, ?)
         ON CONFLICT(owner_id) DO UPDATE SET refreshed_at = excluded.refreshed_at`,
        userId, lastSyncedAt,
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
