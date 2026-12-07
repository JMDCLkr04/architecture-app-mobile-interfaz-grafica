import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { progressMutationResponseSchema } from '@/modules/progress/schemas/progress-mutation.schema';
import type { ProgressMutationResponse } from '@/modules/progress/interfaces/progress-payload.interface';

export async function deactivateProgressAction(
  projectId: string,
  progressId: string,
  signal?: AbortSignal,
): Promise<ProgressMutationResponse> {
  const response = await api.delete<unknown>(`/projects/${projectId}/progress/${progressId}`, { signal });
  const parsed = progressMutationResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una respuesta inválida al anular el avance.');

  return parsed.data;
}
