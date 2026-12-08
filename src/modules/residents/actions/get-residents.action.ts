import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { residentListResponseSchema } from '@/modules/residents/schemas/resident.schema';
import type { Resident } from '@/modules/residents/interfaces/resident.interface';

export async function getResidentsAction(signal?: AbortSignal): Promise<Resident[]> {
  const response = await api.get<unknown>('/residents', { signal });
  const parsed = residentListResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una lista de residentes inválida.');

  return parsed.data.data;
}
