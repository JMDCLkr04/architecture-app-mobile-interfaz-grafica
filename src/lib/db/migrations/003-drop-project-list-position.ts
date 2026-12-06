import type { SQLiteDatabase } from 'expo-sqlite';

export async function dropProjectListPosition(db: SQLiteDatabase): Promise<void> {
  // Lists saved before sync only have a position. Keep their order below dated rows.
  await db.execAsync(`
    DROP INDEX idx_projects_owner_position;
    ALTER TABLE projects RENAME COLUMN created_at TO sort_key;
    UPDATE projects SET sort_key = -1 - list_position WHERE sort_key IS NULL;
    ALTER TABLE projects DROP COLUMN list_position;
  `);
}
