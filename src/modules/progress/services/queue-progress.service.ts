import type { LocationResult } from '@/lib/location';
import type { LocalPhoto } from '@/lib/media/local-photo.interface';
import type { Session } from '@/lib/session';
import { LOCATION_REQUIRED_MESSAGES, NO_SESSION_MESSAGE } from '@/modules/progress/constants/progress.constants';
import type { ProgressOutbox } from '@/modules/progress/interfaces/pending-progress.interface';
import type { ProgressFormValues } from '@/modules/progress/schemas/progress-form.schema';
import { toCreateProgressPayload } from '@/modules/progress/utils/progress.mapper';

export interface QueueProgressInput {
  form: ProgressFormValues;
  photos: LocalPhoto[];
  itemLabel: string;
}

interface QueueProgressDependencies {
  outbox: Pick<ProgressOutbox, 'add'>;
  getSession: () => Session | null;
  getLocation: () => Promise<LocationResult>;
  compress: (photo: LocalPhoto) => Promise<string>;
  copyPhotos: (folderName: string, uris: string[]) => Promise<string[]>;
  deletePhotos: (folderName: string) => void;
  createId: () => string;
}

// Registrar un avance solo lo guarda en la cola del teléfono; el envío ocurre aparte.
export function createQueueProgress(dependencies: QueueProgressDependencies) {
  const { outbox, getSession, getLocation, compress, copyPhotos, deletePhotos, createId } = dependencies;

  return async (projectId: string, { form, photos, itemLabel }: QueueProgressInput): Promise<void> => {
    const session = getSession();
    if (!session) throw new Error(NO_SESSION_MESSAGE);

    const location = await getLocation();
    if (location.status !== 'captured') throw new Error(LOCATION_REQUIRED_MESSAGES[location.status]);

    const id = createId();
    const photoUris = await copyPhotos(id, await Promise.all(photos.map(compress)));
    const payload = toCreateProgressPayload(id, form, new Date(), location.coordinates);

    try {
      await outbox.add(session.userId, { id, projectId, itemLabel, payload, photoUris });
    } catch (error) {
      deletePhotos(id);
      throw new Error('No se pudo guardar el avance en el teléfono.', { cause: error });
    }
  };
}
