import type { SQLiteDatabase } from 'expo-sqlite';

// Última lista de rubros recibida por obra: permite abrir el formulario de avance sin conexión.
export async function createRecordableItemsCache(db: SQLiteDatabase): Promise<void> {
  await db.execAsync(`
    CREATE TABLE recordable_items_cache (
      owner_id TEXT NOT NULL,
      project_id TEXT NOT NULL,
      items TEXT NOT NULL,
      saved_at INTEGER NOT NULL,
      PRIMARY KEY (owner_id, project_id)
    );
  `);
}
