import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { progressMutationResponseSchema } from '@/modules/progress/schemas/progress-mutation.schema';
import type {
  ProgressMutationResponse,
  UpdateProgressPayload,
} from '@/modules/progress/interfaces/progress-payload.interface';

export async function updateProgressAction(
  projectId: string,
  progressId: string,
  payload: UpdateProgressPayload,
  signal?: AbortSignal,
): Promise<ProgressMutationResponse> {
  const response = await api.patch<unknown>(`/projects/${projectId}/progress/${progressId}`, payload, { signal });
  const parsed = progressMutationResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una respuesta inválida al editar el avance.');

  return parsed.data;
}
