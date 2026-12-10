import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { messageResponseSchema } from '@/lib/api/message-response.schema';
import type { MessageResponse } from '@/lib/api/message-response.schema';
import { PROGRESS_REQUEST_TIMEOUT_MS } from '@/modules/progress/constants/progress-request.constants';
import { toProgressFormData } from '@/modules/progress/utils/progress-form-data';
import type { CreateProgressPayload } from '@/modules/progress/interfaces/progress-payload.interface';

// El avance y sus fotos viajan en una sola petición: el servidor guarda todo o nada.
export async function createProgressAction(
  projectId: string,
  payload: CreateProgressPayload,
  photoUris: string[],
): Promise<MessageResponse> {
  const response = await api.post<unknown>(`/projects/${projectId}/progress`, toProgressFormData({ ...payload }, photoUris), {
    headers: { 'Content-Type': 'multipart/form-data' },
    timeout: PROGRESS_REQUEST_TIMEOUT_MS,
  });
  const parsed = messageResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una respuesta inválida al registrar el avance.');

  return parsed.data;
}
