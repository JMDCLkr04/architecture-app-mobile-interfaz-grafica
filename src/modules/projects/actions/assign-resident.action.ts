import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { messageResponseSchema } from '@/lib/api/message-response.schema';
import type { MessageResponse } from '@/lib/api/message-response.schema';

export async function assignResidentAction(projectId: string, residentId: string): Promise<MessageResponse> {
  const response = await api.put<unknown>(`/projects/${projectId}/resident`, { residentId });
  return parseResponse(
    messageResponseSchema,
    response.data,
    'El servidor devolvió una respuesta inválida al asignar el residente.',
  );
}
