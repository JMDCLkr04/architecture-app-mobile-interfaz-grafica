import { randomUUID } from 'expo-crypto';

import { getCurrentCoordinates } from '@/lib/location';
import { compressPhoto } from '@/lib/media/compress-photo';
import { copyToPhotoFolder, deletePhotoFolder } from '@/lib/media/photo-folder';
import { getSession, isSameSession } from '@/lib/session';
import { createProgressAction } from '@/modules/progress/actions/create-progress.action';
import { progressOutboxRepository } from '@/modules/progress/repositories/progress-outbox.repository';
import { createQueueProgress } from '@/modules/progress/services/queue-progress.service';
import { createSendPendingProgress } from '@/modules/progress/services/send-pending-progress.service';

export const queueProgress = createQueueProgress({
  outbox: progressOutboxRepository,
  getSession,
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
  getSession,
  isSameSession,
});
