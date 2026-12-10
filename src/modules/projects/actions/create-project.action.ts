import { z } from 'zod';

import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import type { CreateProjectPayload } from '@/modules/projects/interfaces/create-project-payload.interface';

const createProjectResponseSchema = z.object({
  data: z.object({ id: z.string().min(1) }),
  message: z.string(),
});

type CreateProjectResponse = z.infer<typeof createProjectResponseSchema>;

export async function createProjectAction(payload: CreateProjectPayload): Promise<CreateProjectResponse> {
  const response = await api.post<unknown>('/projects', payload);
  return parseResponse(
    createProjectResponseSchema,
    response.data,
    'El servidor devolvió una respuesta inválida al crear la obra.',
  );
}
