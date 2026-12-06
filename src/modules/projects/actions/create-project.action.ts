import { z } from 'zod';

import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import type { CreateProjectPayload } from '@/modules/projects/interfaces/create-project-payload.interface';

const createProjectResponseSchema = z.object({
  data: z.object({ id: z.string().min(1) }),
  message: z.string(),
  status: z.number(),
});

export async function createProjectAction(payload: CreateProjectPayload): Promise<z.infer<typeof createProjectResponseSchema>> {
  const response = await api.post<unknown>('/projects', payload);
  const parsed = createProjectResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una respuesta inválida al crear la obra.');

  return parsed.data;
}
