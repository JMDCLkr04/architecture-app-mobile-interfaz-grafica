import type { SQLiteDatabase } from 'expo-sqlite';

// La lista de obras del arquitecto pasa a guardarse como copia en offline_snapshots.
export async function dropProjectList(db: SQLiteDatabase): Promise<void> {
  await db.execAsync(`
    DROP TABLE projects;
    DROP TABLE project_list_downloads;
  `);
}
