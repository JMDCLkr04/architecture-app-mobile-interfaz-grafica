import { api } from '@/lib/api/client';
import { toPage } from '@/lib/api/pagination';
import type { Page } from '@/lib/api/pagination';
import { parseResponse } from '@/lib/api/parse-response';
import { residentActivityPageResponseSchema } from '@/modules/residents/schemas/resident.schema';
import type { ResidentActivity } from '@/modules/residents/interfaces/resident.interface';

const ACTIVITY_PAGE_SIZE = 20;

export async function getResidentActivityAction(
  residentId: string,
  page: number,
  signal?: AbortSignal,
): Promise<Page<ResidentActivity>> {
  const response = await api.get<unknown>(`/residents/${residentId}/activity`, {
    params: { page, limit: ACTIVITY_PAGE_SIZE },
    signal,
  });
  return toPage(
    parseResponse(residentActivityPageResponseSchema, response.data, 'El servidor devolvió una actividad de residente inválida.'),
  );
}
