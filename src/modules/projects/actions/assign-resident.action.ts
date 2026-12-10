import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { projectMutationResponseSchema } from '@/modules/projects/schemas/project-mutation.schema';
import type { AssignResidentPayload } from '@/modules/projects/interfaces/assign-resident-payload.interface';

export async function assignResidentAction(
  projectId: string,
  payload: AssignResidentPayload,
  signal?: AbortSignal,
): Promise<{ message: string }> {
  const response = await api.put<unknown>(`/projects/${projectId}/resident`, payload, { signal });
  const parsed = projectMutationResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una respuesta inválida al asignar el residente.');

  return parsed.data;
}
