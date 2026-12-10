import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { createProjectResponseSchema } from '@/modules/projects/schemas/create-project.schema';
import type { CreateProjectPayload } from '@/modules/projects/interfaces/create-project-payload.interface';
import type { CreateProjectResponse } from '@/modules/projects/schemas/create-project.schema';

export async function createProjectAction(payload: CreateProjectPayload): Promise<CreateProjectResponse> {
  const response = await api.post<unknown>('/projects', payload);
  return parseResponse(
    createProjectResponseSchema,
    response.data,
    'El servidor devolvió una respuesta inválida al crear la obra.',
  );
}
