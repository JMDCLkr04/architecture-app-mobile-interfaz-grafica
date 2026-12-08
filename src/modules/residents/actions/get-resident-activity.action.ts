import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { residentActivityPageResponseSchema } from '@/modules/residents/schemas/resident.schema';
import type { ResidentActivityPage } from '@/modules/residents/interfaces/resident.interface';

const ACTIVITY_PAGE_SIZE = 20;

export async function getResidentActivityAction(
  residentId: string,
  page: number,
  signal?: AbortSignal,
): Promise<ResidentActivityPage> {
  const response = await api.get<unknown>(`/residents/${residentId}/activity`, {
    params: { page, limit: ACTIVITY_PAGE_SIZE },
    signal,
  });
  const parsed = residentActivityPageResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una actividad de residente inválida.');

  const { data, metadata } = parsed.data;
  return { activities: data, page: metadata.page, totalPages: metadata.totalPages };
}
