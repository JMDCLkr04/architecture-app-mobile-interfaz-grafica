import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { progressMutationResponseSchema } from '@/modules/progress/schemas/progress-mutation.schema';
import type {
  CreateProgressPayload,
  ProgressMutationResponse,
} from '@/modules/progress/interfaces/progress-payload.interface';

export async function createProgressAction(
  projectId: string,
  payload: CreateProgressPayload,
  signal?: AbortSignal,
): Promise<ProgressMutationResponse> {
  const response = await api.post<unknown>(`/projects/${projectId}/progress`, payload, { signal });
  const parsed = progressMutationResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una respuesta inválida al registrar el avance.');

  return parsed.data;
}
