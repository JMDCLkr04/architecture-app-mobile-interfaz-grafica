import type { LocationResult } from '@/lib/location';
import type { LocalPhoto } from '@/lib/media/local-photo.interface';
import { LOCATION_REQUIRED_MESSAGES } from '@/modules/progress/constants/progress.constants';
import type {
  CreateProgressPayload,
  ProgressCreatedResponse,
  ProgressMutationResponse,
} from '@/modules/progress/interfaces/progress-payload.interface';
import type { ProgressFormValues } from '@/modules/progress/schemas/progress-form.schema';
import { toCreateProgressPayload } from '@/modules/progress/utils/progress.mapper';

interface RegisterProgressDependencies {
  saveProgress: (projectId: string, payload: CreateProgressPayload) => Promise<ProgressCreatedResponse>;
  uploadPhotos: (projectId: string, progressId: string, photos: LocalPhoto[]) => Promise<ProgressMutationResponse>;
  getLocation: () => Promise<LocationResult>;
}

// El avance se guarda aunque fallen las fotos: el usuario las vuelve a subir desde la edición.
export type RegisterProgressResult =
  | { status: 'registered'; message: string }
  | { status: 'photos-failed'; message: string; progressId: string };

// La ubicación es obligatoria: sin ella el avance no se envía al servidor.
export function createRegisterProgress({ saveProgress, uploadPhotos, getLocation }: RegisterProgressDependencies) {
  return async (projectId: string, form: ProgressFormValues, photos: LocalPhoto[]): Promise<RegisterProgressResult> => {
    const location = await getLocation();
    if (location.status !== 'captured') throw new Error(LOCATION_REQUIRED_MESSAGES[location.status]);

    const created = await saveProgress(projectId, toCreateProgressPayload(form, new Date(), location.coordinates));
    if (photos.length === 0) return { status: 'registered', message: created.message };

    try {
      await uploadPhotos(projectId, created.progressId, photos);
      return { status: 'registered', message: created.message };
    } catch {
      return { status: 'photos-failed', message: created.message, progressId: created.progressId };
    }
  };
}
