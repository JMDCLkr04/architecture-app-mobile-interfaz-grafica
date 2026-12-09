import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { availableResidentListResponseSchema } from '@/modules/residents/schemas/resident.schema';
import type { AvailableResident } from '@/modules/residents/interfaces/resident.interface';

export async function getAvailableResidentsAction(signal?: AbortSignal): Promise<AvailableResident[]> {
  const response = await api.get<unknown>('/residents/available', { signal });
  const parsed = availableResidentListResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una lista de residentes disponibles inválida.');

  return parsed.data.data;
}
