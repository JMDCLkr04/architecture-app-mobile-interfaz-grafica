import { runGuardedTransaction } from '@/lib/db/transaction';

// Tablas con copia local por usuario (columna owner_id). Al crear una nueva, agrégala aquí.
// progress_outbox no está: los avances sin enviar se conservan hasta que esa cuenta vuelva a entrar.
const USER_SCOPED_TABLES = ['projects', 'project_list_downloads', 'recordable_items_cache'] as const;

const canAlwaysWrite = () => true;

export function clearUserData(userId: string): Promise<boolean> {
  return runGuardedTransaction(canAlwaysWrite, async (db) => {
    for (const table of USER_SCOPED_TABLES) {
      await db.runAsync(`DELETE FROM ${table} WHERE owner_id = ?`, userId);
    }
    return true;
  });
}
