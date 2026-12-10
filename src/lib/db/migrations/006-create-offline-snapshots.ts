import type { SQLiteDatabase } from 'expo-sqlite';

// Última respuesta de cada consulta que debe verse sin conexión. Reemplaza la copia exclusiva de rubros.
export async function createOfflineSnapshots(db: SQLiteDatabase): Promise<void> {
  await db.execAsync(`
    CREATE TABLE offline_snapshots (
      owner_id TEXT NOT NULL,
      key TEXT NOT NULL,
      data TEXT NOT NULL,
      saved_at INTEGER NOT NULL,
      PRIMARY KEY (owner_id, key)
    );

    DROP TABLE recordable_items_cache;
  `);
}
