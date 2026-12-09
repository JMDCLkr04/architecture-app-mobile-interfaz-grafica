import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { progressMutationResponseSchema } from '@/modules/progress/schemas/progress-mutation.schema';
import type { ProgressMutationResponse } from '@/modules/progress/interfaces/progress-payload.interface';

export async function deleteProgressPhotoAction(
  projectId: string,
  progressId: string,
  photoId: string,
): Promise<ProgressMutationResponse> {
  const response = await api.delete<unknown>(`/projects/${projectId}/progress/${progressId}/photos/${photoId}`);
  const parsed = progressMutationResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una respuesta inválida al quitar la foto.');

  return parsed.data;
}
