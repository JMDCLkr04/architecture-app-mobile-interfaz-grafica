import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { messageResponseSchema } from '@/lib/api/message-response.schema';
import type { MessageResponse } from '@/lib/api/message-response.schema';

export async function deleteBudgetAction(projectId: string): Promise<MessageResponse> {
  const response = await api.delete<unknown>(`/projects/${projectId}/budget`);
  return parseResponse(
    messageResponseSchema,
    response.data,
    'El servidor devolvió una respuesta inválida al eliminar el presupuesto.',
  );
}
