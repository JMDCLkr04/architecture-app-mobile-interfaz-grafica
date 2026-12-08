import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { residentCreatedResponseSchema } from '@/modules/residents/schemas/resident.schema';
import type { Resident } from '@/modules/residents/interfaces/resident.interface';
import type { CreateResidentPayload } from '@/modules/residents/schemas/create-resident.schema';

export async function createResidentAction(
  payload: CreateResidentPayload,
  signal?: AbortSignal,
): Promise<{ data: Resident; message: string }> {
  const response = await api.post<unknown>('/residents', payload, { signal });
  const parsed = residentCreatedResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una respuesta inválida al crear el residente.');

  return parsed.data;
}
