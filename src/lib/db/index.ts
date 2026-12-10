import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';

import { migrateDbIfNeeded } from '@/lib/db/migrations';

// Nombre nuevo al reiniciar las migraciones: las bases de desarrollo anteriores no se reutilizan.
const DATABASE_NAME = 'architecture-offline.db';

let database: Promise<SQLiteDatabase> | undefined;

async function openDatabase(): Promise<SQLiteDatabase> {
  const connection = await openDatabaseAsync(DATABASE_NAME);

  try {
    await migrateDbIfNeeded(connection);
    return connection;
  } catch (error) {
    await connection.closeAsync();
    throw error;
  }
}

export function getDatabase(): Promise<SQLiteDatabase> {
  database ??= openDatabase().catch((error: unknown) => {
    database = undefined;
    throw error;
  });

  return database;
}
