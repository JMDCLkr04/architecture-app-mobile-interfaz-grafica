import type { LocationResult } from '@/lib/location';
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

export interface RegisterProgressResult {
  message: string;
  locationStatus: LocationResult['status'];
}

// Sin ubicación el avance igual se registra: el permiso es opcional para el residente.
export function createRegisterProgress({ saveProgress, getLocation }: RegisterProgressDependencies) {
  return async (projectId: string, form: ProgressFormValues): Promise<RegisterProgressResult> => {
    const location = await getLocation();
    const coordinates = location.status === 'captured' ? location.coordinates : undefined;
    const payload = toCreateProgressPayload(form, new Date(), coordinates);
    const { message } = await saveProgress(projectId, payload);

    return { message, locationStatus: location.status };
  };
}
