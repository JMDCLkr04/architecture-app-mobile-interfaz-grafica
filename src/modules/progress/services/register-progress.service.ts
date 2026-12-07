import type { LocationResult } from '@/lib/location';
import { LOCATION_REQUIRED_MESSAGES } from '@/modules/progress/constants/progress.constants';
import type {
  CreateProgressPayload,
  ProgressMutationResponse,
} from '@/modules/progress/interfaces/progress-payload.interface';
import type { ProgressFormValues } from '@/modules/progress/schemas/progress-form.schema';
import { toCreateProgressPayload } from '@/modules/progress/utils/progress.mapper';

interface RegisterProgressDependencies {
  saveProgress: (projectId: string, payload: CreateProgressPayload) => Promise<ProgressMutationResponse>;
  getLocation: () => Promise<LocationResult>;
}

// La ubicación es obligatoria: sin ella el avance no se envía al servidor.
export function createRegisterProgress({ saveProgress, getLocation }: RegisterProgressDependencies) {
  return async (projectId: string, form: ProgressFormValues): Promise<ProgressMutationResponse> => {
    const location = await getLocation();
    if (location.status !== 'captured') throw new Error(LOCATION_REQUIRED_MESSAGES[location.status]);

    return saveProgress(projectId, toCreateProgressPayload(form, new Date(), location.coordinates));
  };
}
