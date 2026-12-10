import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { residentListResponseSchema } from '@/modules/residents/schemas/resident.schema';
import type { Resident } from '@/modules/residents/interfaces/resident.interface';

export async function getResidentsAction(signal?: AbortSignal): Promise<Resident[]> {
  const response = await api.get<unknown>('/residents', { signal });
  return parseResponse(
    residentListResponseSchema,
    response.data,
    'El servidor devolvió una lista de residentes inválida.',
  ).data;
}
