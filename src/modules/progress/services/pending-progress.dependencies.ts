import { randomUUID } from 'expo-crypto';

import { getCurrentCoordinates } from '@/lib/location';
import { compressPhoto } from '@/lib/media/compress-photo';
import { copyToPhotoFolder, deletePhotoFolder } from '@/lib/media/photo-folder';
import { isSameSession, useSessionStore } from '@/lib/session';
import { createProgressAction } from '@/modules/progress/actions/create-progress.action';
import { progressOutboxRepository } from '@/modules/progress/repositories/progress-outbox.repository';
import { createDiscardPendingProgress } from '@/modules/progress/services/discard-pending-progress.service';
import { createQueueProgress } from '@/modules/progress/services/queue-progress.service';
import { createSendPendingProgress } from '@/modules/progress/services/send-pending-progress.service';
import type { PendingProgressReader } from '@/modules/progress/interfaces/pending-progress.interface';

export const queueProgress = createQueueProgress({
  outbox: progressOutboxRepository,
  getSession: () => useSessionStore.getState().session,
  getLocation: getCurrentCoordinates,
  compress: compressPhoto,
  copyPhotos: copyToPhotoFolder,
  deletePhotos: deletePhotoFolder,
  createId: randomUUID,
});

export const sendPendingProgress = createSendPendingProgress({
  outbox: progressOutboxRepository,
  send: createProgressAction,
  deletePhotos: deletePhotoFolder,
  getSession: () => useSessionStore.getState().session,
  isSameSession,
});

export const discardPendingProgress = createDiscardPendingProgress({
  outbox: progressOutboxRepository,
  deletePhotos: deletePhotoFolder,
});

export const pendingProgressReader: PendingProgressReader = progressOutboxRepository;
