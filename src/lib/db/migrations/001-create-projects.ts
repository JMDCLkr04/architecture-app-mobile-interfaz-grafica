import type { SQLiteDatabase } from 'expo-sqlite';

export async function createProjects(db: SQLiteDatabase): Promise<void> {
  await db.execAsync(`
    CREATE TABLE projects (
      owner_id TEXT NOT NULL,
      id TEXT NOT NULL,
      name TEXT NOT NULL,
      location TEXT NOT NULL,
      status TEXT NOT NULL CHECK (status IN ('in_progress', 'completed')),
      list_position INTEGER NOT NULL,
      PRIMARY KEY (owner_id, id)
    );

    CREATE INDEX idx_projects_owner_position
      ON projects (owner_id, list_position);

    CREATE TABLE project_list_downloads (
      owner_id TEXT PRIMARY KEY NOT NULL,
      refreshed_at INTEGER NOT NULL
    );
  `);
}