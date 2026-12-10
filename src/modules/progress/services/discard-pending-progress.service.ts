import { deletePhotoFolder } from '@/lib/media/photo-folder';
import { progressOutboxRepository } from '@/modules/progress/repositories/progress-outbox.repository';

export async function discardPendingProgress(id: string): Promise<void> {
  await progressOutboxRepository.remove(id);
  deletePhotoFolder(id);
}
