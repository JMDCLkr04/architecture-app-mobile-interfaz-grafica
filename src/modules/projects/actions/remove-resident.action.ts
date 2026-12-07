import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { projectMutationResponseSchema } from '@/modules/projects/schemas/project-mutation.schema';

export async function removeResidentAction(projectId: string, signal?: AbortSignal): Promise<{ message: string }> {
  const response = await api.delete<unknown>(`/projects/${projectId}/resident`, { signal });
  const parsed = projectMutationResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una respuesta inválida al quitar el residente.');

  return parsed.data;
}
