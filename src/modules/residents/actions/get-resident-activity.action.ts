import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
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
  const { data, metadata } = parseResponse(
    residentActivityPageResponseSchema,
    response.data,
    'El servidor devolvió una actividad de residente inválida.',
  );
  return { activities: data, page: metadata.page, totalPages: metadata.totalPages };
}
