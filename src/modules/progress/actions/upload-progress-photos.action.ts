import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { progressPhotosUploadedResponseSchema } from '@/modules/progress/schemas/progress-photo.schema';
import type { ProgressMutationResponse } from '@/modules/progress/interfaces/progress-payload.interface';

const PHOTO_UPLOAD_TIMEOUT_MS = 60000;

export async function uploadProgressPhotosAction(
  projectId: string,
  progressId: string,
  fileUris: string[],
): Promise<ProgressMutationResponse> {
  const formData = new FormData();
  fileUris.forEach((uri, index) => {
    formData.append('photos', { uri, name: `photo-${index + 1}.jpg`, type: 'image/jpeg' } as unknown as Blob);
  });

  const response = await api.post<unknown>(`/projects/${projectId}/progress/${progressId}/photos`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    timeout: PHOTO_UPLOAD_TIMEOUT_MS,
  });
  const parsed = progressPhotosUploadedResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una respuesta inválida al subir las fotos.');

  return { message: parsed.data.message };
}
