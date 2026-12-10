import { createLoadWithOfflineCopy } from '@/lib/offline/offline-copy.service';
import { snapshotRepository } from '@/lib/offline/snapshot.repository';
import { isSameSession, useSessionStore } from '@/lib/session';

export { offlineKeys } from '@/lib/offline/offline-keys';

export const loadWithOfflineCopy = createLoadWithOfflineCopy({
  snapshots: snapshotRepository,
  getSession: () => useSessionStore.getState().session,
  isSameSession,
});
