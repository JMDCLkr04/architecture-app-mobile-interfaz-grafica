import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { messageResponseSchema } from '@/lib/api/message-response.schema';
import type { MessageResponse } from '@/lib/api/message-response.schema';

export async function removeResidentAction(projectId: string, signal?: AbortSignal): Promise<MessageResponse> {
  const response = await api.delete<unknown>(`/projects/${projectId}/resident`, { signal });
  const parsed = messageResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una respuesta inválida al quitar el residente.');

  return parsed.data;
}
