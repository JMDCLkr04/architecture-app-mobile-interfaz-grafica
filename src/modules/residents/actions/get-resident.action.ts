import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { residentContactResponseSchema } from '@/modules/residents/schemas/resident.schema';
import type { ResidentContact } from '@/modules/residents/interfaces/resident.interface';

export async function getResidentAction(residentId: string, signal?: AbortSignal): Promise<ResidentContact> {
  const response = await api.get<unknown>(`/residents/${residentId}`, { signal });
  return parseResponse(
    residentContactResponseSchema,
    response.data,
    'El servidor devolvió un residente inválido.',
  ).data;
}
