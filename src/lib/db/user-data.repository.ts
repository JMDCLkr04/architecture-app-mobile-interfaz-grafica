import { getDatabase } from '@/lib/db';

// Tablas con datos de cada usuario (columna owner_id). Al crear una nueva, agrégala aquí.
// progress_outbox no está: los avances sin enviar se conservan hasta que esa cuenta vuelva a entrar.
const USER_SCOPED_TABLES = ['offline_snapshots'] as const;

export async function clearUserData(userId: string): Promise<void> {
  const db = await getDatabase();
  await db.withTransactionAsync(async () => {
    for (const table of USER_SCOPED_TABLES) {
      await db.runAsync(`DELETE FROM ${table} WHERE owner_id = ?`, userId);
    }
  });
}
