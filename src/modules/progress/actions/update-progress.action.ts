import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { PROGRESS_REQUEST_TIMEOUT_MS } from '@/modules/progress/constants/progress-request.constants';
import { progressMutationResponseSchema } from '@/modules/progress/schemas/progress-mutation.schema';
import { toProgressFormData } from '@/modules/progress/utils/progress-form-data';
import type {
  ProgressMutationResponse,
  UpdateProgressPayload,
} from '@/modules/progress/interfaces/progress-payload.interface';

// Campos, fotos quitadas y fotos nuevas se guardan juntos en una sola petición.
export async function updateProgressAction(
  projectId: string,
  progressId: string,
  payload: UpdateProgressPayload,
  photoUris: string[],
): Promise<ProgressMutationResponse> {
  const response = await api.patch<unknown>(
    `/projects/${projectId}/progress/${progressId}`,
    toProgressFormData({ ...payload }, photoUris),
    { headers: { 'Content-Type': 'multipart/form-data' }, timeout: PROGRESS_REQUEST_TIMEOUT_MS },
  );
  const parsed = progressMutationResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una respuesta inválida al editar el avance.');

  return parsed.data;
}
