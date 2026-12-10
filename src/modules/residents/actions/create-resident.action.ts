import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { residentCreatedResponseSchema } from '@/modules/residents/schemas/resident.schema';
import type { CreateResidentPayload } from '@/modules/residents/schemas/create-resident.schema';
import type { ResidentCreatedResponse } from '@/modules/residents/schemas/resident.schema';

export async function createResidentAction(payload: CreateResidentPayload): Promise<ResidentCreatedResponse> {
  const response = await api.post<unknown>('/residents', payload);
  return parseResponse(
    residentCreatedResponseSchema,
    response.data,
    'El servidor devolvió una respuesta inválida al crear el residente.',
  );
}
