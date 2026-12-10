import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { availableResidentListResponseSchema } from '@/modules/residents/schemas/resident.schema';
import type { ResidentContact } from '@/modules/residents/interfaces/resident.interface';

export async function getAvailableResidentsAction(signal?: AbortSignal): Promise<ResidentContact[]> {
  const response = await api.get<unknown>('/residents/available', { signal });
  return parseResponse(
    availableResidentListResponseSchema,
    response.data,
    'El servidor devolvió una lista de residentes disponibles inválida.',
  ).data;
}
