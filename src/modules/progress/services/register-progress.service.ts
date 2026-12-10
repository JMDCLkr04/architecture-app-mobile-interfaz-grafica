import type { LocationResult } from '@/lib/location';
import type { LocalPhoto } from '@/lib/media/local-photo.interface';
import { LOCATION_REQUIRED_MESSAGES } from '@/modules/progress/constants/progress.constants';
import type {
  CreateProgressPayload,
  ProgressCreatedResponse,
} from '@/modules/progress/interfaces/progress-payload.interface';
import type { ProgressFormValues } from '@/modules/progress/schemas/progress-form.schema';
import { toCreateProgressPayload } from '@/modules/progress/utils/progress.mapper';

interface RegisterProgressDependencies {
  saveProgress: (projectId: string, payload: CreateProgressPayload, photoUris: string[]) => Promise<ProgressCreatedResponse>;
  compress: (photo: LocalPhoto) => Promise<string>;
  getLocation: () => Promise<LocationResult>;
}

// La ubicación es obligatoria: sin ella el avance no se envía al servidor.
export function createRegisterProgress({ saveProgress, compress, getLocation }: RegisterProgressDependencies) {
  return async (projectId: string, form: ProgressFormValues, photos: LocalPhoto[]): Promise<ProgressCreatedResponse> => {
    const location = await getLocation();
    if (location.status !== 'captured') throw new Error(LOCATION_REQUIRED_MESSAGES[location.status]);

    const photoUris = await Promise.all(photos.map(compress));
    return saveProgress(projectId, toCreateProgressPayload(form, new Date(), location.coordinates), photoUris);
  };
}
