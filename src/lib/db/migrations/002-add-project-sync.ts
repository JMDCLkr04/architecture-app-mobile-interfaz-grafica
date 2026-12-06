import type { SQLiteDatabase } from 'expo-sqlite';

export async function addProjectSync(db: SQLiteDatabase): Promise<void> {
  await db.execAsync(`
    ALTER TABLE projects ADD COLUMN is_active INTEGER NOT NULL DEFAULT 1
      CHECK (is_active IN (0, 1));
    ALTER TABLE projects ADD COLUMN created_at INTEGER;
    ALTER TABLE project_list_downloads ADD COLUMN sync_since TEXT;
  `);
}
