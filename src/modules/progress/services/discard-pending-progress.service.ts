import type { ProgressOutbox } from '@/modules/progress/interfaces/pending-progress.interface';

interface DiscardPendingProgressDependencies {
  outbox: Pick<ProgressOutbox, 'remove'>;
  deletePhotos: (folderName: string) => void;
}

// Quita un avance de la cola junto con las fotos copiadas para enviarlo.
export function createDiscardPendingProgress({ outbox, deletePhotos }: DiscardPendingProgressDependencies) {
  return async (id: string): Promise<void> => {
    await outbox.remove(id);
    deletePhotos(id);
  };
}
