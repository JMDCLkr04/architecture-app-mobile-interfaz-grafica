import type { SQLiteDatabase } from 'expo-sqlite';

import { getDatabase } from '@/lib/db';

type TransactionStep = (db: SQLiteDatabase) => Promise<boolean>;

// La conexión es única: las transacciones exclusivas se encadenan para no chocar entre sí.
let lastTransaction: Promise<unknown> = Promise.resolve();

// expo-sqlite solo revierte si el callback lanza; este error nunca sale de este archivo.
const ROLLBACK = new Error('rollback');

/**
 * Ejecuta `step` en una transacción exclusiva y la confirma solo si `canWrite` sigue
 * siendo verdadero antes y después, y si `step` devuelve true. Devuelve si se confirmó.
 */
export function runGuardedTransaction(canWrite: () => boolean, step: TransactionStep): Promise<boolean> {
  const transaction = lastTransaction.then(() => commitIfAllowed(canWrite, step));
  lastTransaction = transaction.catch(() => undefined);
  return transaction;
}

async function commitIfAllowed(canWrite: () => boolean, step: TransactionStep): Promise<boolean> {
  const db = await getDatabase();
  if (!canWrite()) return false;

  try {
    await db.withExclusiveTransactionAsync(async (transaction) => {
      const shouldCommit = canWrite() && await step(transaction) && canWrite();
      if (!shouldCommit) throw ROLLBACK;
    });
    return true;
  } catch (error) {
    if (error === ROLLBACK) return false;
    throw error;
  }
}
