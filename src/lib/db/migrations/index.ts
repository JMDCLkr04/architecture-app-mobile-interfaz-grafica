import type { SQLiteDatabase } from 'expo-sqlite';

import { createProjects } from '@/lib/db/migrations/001-create-projects';
import { addProjectSync } from '@/lib/db/migrations/002-add-project-sync';
import { dropProjectListPosition } from '@/lib/db/migrations/003-drop-project-list-position';
import { createRecordableItemsCache } from '@/lib/db/migrations/004-create-recordable-items-cache';
import { createProgressOutbox } from '@/lib/db/migrations/005-create-progress-outbox';
import { createOfflineSnapshots } from '@/lib/db/migrations/006-create-offline-snapshots';
import { dropProjectList } from '@/lib/db/migrations/007-drop-project-list';

type Migration = (db: SQLiteDatabase) => Promise<void>;

const migrations: Migration[] = [
  createProjects,
  addProjectSync,
  dropProjectListPosition,
  createRecordableItemsCache,
  createProgressOutbox,
  createOfflineSnapshots,
  dropProjectList,
];

export async function migrateDbIfNeeded(db: SQLiteDatabase): Promise<void> {
  await db.execAsync('PRAGMA journal_mode = WAL');

  const row = await db.getFirstAsync<{ user_version: number }>(
    'PRAGMA user_version',
  );
  let version = row?.user_version ?? 0;

  while (version < migrations.length) {
    const migration = migrations[version];
    const nextVersion = version + 1;

    await db.withTransactionAsync(async () => {
      await migration(db);
      await db.execAsync(`PRAGMA user_version = ${nextVersion}`);
    });

    version = nextVersion;
  }
}
