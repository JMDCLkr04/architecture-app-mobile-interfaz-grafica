import type { SQLiteDatabase } from 'expo-sqlite';

export async function dropProjectListPosition(db: SQLiteDatabase): Promise<void> {
  // Las listas guardadas antes de la sincronización solo tenían posición: quedan debajo de las filas con fecha, en su orden.
  await db.execAsync(`
    DROP INDEX idx_projects_owner_position;
    ALTER TABLE projects RENAME COLUMN created_at TO sort_key;
    UPDATE projects SET sort_key = -1 - list_position WHERE sort_key IS NULL;
    ALTER TABLE projects DROP COLUMN list_position;
  `);
}
