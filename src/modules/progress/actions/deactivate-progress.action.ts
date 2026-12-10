import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { messageResponseSchema } from '@/lib/api/message-response.schema';
import type { MessageResponse } from '@/lib/api/message-response.schema';

export async function deactivateProgressAction(
  projectId: string,
  progressId: string,
  signal?: AbortSignal,
): Promise<MessageResponse> {
  const response = await api.delete<unknown>(`/projects/${projectId}/progress/${progressId}`, { signal });
  return parseResponse(
    messageResponseSchema,
    response.data,
    'El servidor devolvió una respuesta inválida al anular el avance.',
  );
}
