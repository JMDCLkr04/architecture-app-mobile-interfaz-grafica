import type { SQLiteDatabase } from 'expo-sqlite';

import { getDatabase } from '@/lib/db';

export const DISCARD_PROJECT_WRITE = Symbol('discard project write');
let pendingWrite = Promise.resolve();

async function runWrite(
  canWrite: () => boolean,
  operation: (db: SQLiteDatabase) => Promise<void>,
): Promise<boolean> {
  try {
    const db = await getDatabase();
    if (!canWrite()) return false;

    await db.withExclusiveTransactionAsync(async (transaction) => {
      if (!canWrite()) throw DISCARD_PROJECT_WRITE;
      await operation(transaction);
      if (!canWrite()) throw DISCARD_PROJECT_WRITE;
    });
    return true;
  } catch (error) {
    if (error === DISCARD_PROJECT_WRITE) return false;
    throw new Error('No se pudo actualizar la lista guardada.', { cause: error });
  }
}

export function queueProjectWrite(
  canWrite: () => boolean,
  operation: (db: SQLiteDatabase) => Promise<void>,
): Promise<boolean> {
  const write = pendingWrite.then(() => runWrite(canWrite, operation));
  pendingWrite = write.then(() => undefined, () => undefined);
  return write;
}

export function removeSavedProjects(userId: string, canWrite = () => true): Promise<boolean> {
  return queueProjectWrite(canWrite, async (db) => {
    await db.runAsync('DELETE FROM projects WHERE owner_id = ?', userId);
    await db.runAsync('DELETE FROM project_list_downloads WHERE owner_id = ?', userId);
  });
}
