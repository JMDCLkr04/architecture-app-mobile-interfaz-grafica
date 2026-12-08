import type { SQLiteDatabase } from 'expo-sqlite';

import { getDatabase } from '@/lib/db';
import { runGuardedTransaction } from '@/lib/db/transaction';
import { projectSyncCheckpointSchema } from '@/modules/projects/schemas/project-list.schema';
import { mapProjectListRows } from '@/modules/projects/utils/project-list.mapper';
import type { ProjectListRepository, ProjectSyncBatch } from '@/modules/projects/interfaces/project-list.interface';

const storedCheckpointSchema = projectSyncCheckpointSchema.nullable();
const alwaysWritable = () => true;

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
         ORDER BY p.sort_key DESC, p.id DESC`,
        status ?? null,
        status ?? null,
        userId,
      );

      return mapProjectListRows(rows);
    } catch (error) {
      throw new Error('No se pudieron leer los proyectos guardados.', { cause: error });
    }
  },

  async readCheckpoint(userId) {
    return readStoredCheckpoint(await getDatabase(), userId);
  },

  applyChanges(userId, checkpoint, batch, canWrite) {
    const lastSyncedAt = Date.now();
    return writeProjects(canWrite, async (db) => {
      // Otra sincronización ya avanzó el checkpoint: este lote quedó viejo.
      if (await readStoredCheckpoint(db, userId) !== checkpoint) return false;

      if (batch.mode === 'full') {
        await db.runAsync('UPDATE projects SET is_active = 0 WHERE owner_id = ? AND is_active = 1', userId);
      }
      await upsertProjects(db, userId, batch.projects);
      await saveCheckpoint(db, userId, batch.nextSince, lastSyncedAt);
      return true;
    });
  },

  remove(userId, canWrite = alwaysWritable) {
    return writeProjects(canWrite, async (db) => {
      await db.runAsync('DELETE FROM projects WHERE owner_id = ?', userId);
      await db.runAsync('DELETE FROM project_list_downloads WHERE owner_id = ?', userId);
      return true;
    });
  },
};

async function writeProjects(
  canWrite: () => boolean,
  step: (db: SQLiteDatabase) => Promise<boolean>,
): Promise<boolean> {
  try {
    return await runGuardedTransaction(canWrite, step);
  } catch (error) {
    throw new Error('No se pudo actualizar la lista guardada.', { cause: error });
  }
}

async function readStoredCheckpoint(db: SQLiteDatabase, userId: string): Promise<string | null> {
  const download = await db.getFirstAsync<{ sync_since: unknown }>(
    'SELECT sync_since FROM project_list_downloads WHERE owner_id = ?', userId,
  );
  const parsed = storedCheckpointSchema.safeParse(download === null ? null : download.sync_since);
  // Un checkpoint dañado se trata como ausente: la descarga completa lo repara sin borrar la lista.
  return parsed.success ? parsed.data : null;
}

async function upsertProjects(
  db: SQLiteDatabase,
  userId: string,
  projects: ProjectSyncBatch['projects'],
): Promise<void> {
  for (const project of projects) {
    await db.runAsync(
      `INSERT INTO projects (owner_id, id, name, location, status, is_active, sort_key)
       VALUES (?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(owner_id, id) DO UPDATE SET name = excluded.name,
         location = excluded.location, status = excluded.status,
         is_active = excluded.is_active, sort_key = excluded.sort_key`,
      userId, project.id, project.name, project.location, project.status,
      Number(project.isActive), Date.parse(project.createdAt),
    );
  }
}

async function saveCheckpoint(
  db: SQLiteDatabase,
  userId: string,
  checkpoint: string,
  lastSyncedAt: number,
): Promise<void> {
  await db.runAsync(
    `INSERT INTO project_list_downloads (owner_id, refreshed_at, sync_since) VALUES (?, ?, ?)
     ON CONFLICT(owner_id) DO UPDATE SET refreshed_at = excluded.refreshed_at,
       sync_since = excluded.sync_since`,
    userId, lastSyncedAt, checkpoint,
  );
}
