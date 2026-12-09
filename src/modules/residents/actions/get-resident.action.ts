import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { residentContactResponseSchema } from '@/modules/residents/schemas/resident.schema';
import type { ResidentContact } from '@/modules/residents/interfaces/resident.interface';

export async function getResidentAction(residentId: string, signal?: AbortSignal): Promise<ResidentContact> {
  const response = await api.get<unknown>(`/residents/${residentId}`, { signal });
  const parsed = residentContactResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió un residente inválido.');

  return parsed.data.data;
}
