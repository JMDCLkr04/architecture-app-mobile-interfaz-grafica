import type { SQLiteDatabase } from 'expo-sqlite';

// Cola de avances registrados en el teléfono que aún no llegan al servidor.
export async function createProgressOutbox(db: SQLiteDatabase): Promise<void> {
  await db.execAsync(`
    CREATE TABLE progress_outbox (
      id TEXT PRIMARY KEY NOT NULL,
      owner_id TEXT NOT NULL,
      project_id TEXT NOT NULL,
      item_label TEXT NOT NULL,
      payload TEXT NOT NULL,
      photo_uris TEXT NOT NULL,
      status TEXT NOT NULL CHECK (status IN ('pending', 'failed')),
      error_message TEXT,
      created_at INTEGER NOT NULL
    );

    CREATE INDEX idx_progress_outbox_owner ON progress_outbox (owner_id, created_at);
  `);
}
