import { z } from 'zod';

import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { projectListItemSchema } from '@/modules/projects/interfaces/project-list.interface';
import type { ProjectListItem } from '@/modules/projects/interfaces/project-list.interface';

const projectListResponseSchema = z.object({ data: z.array(projectListItemSchema) });

export async function getProjectsAction(signal?: AbortSignal): Promise<ProjectListItem[]> {
  const response = await api.get<unknown>('/projects', { signal });
  const parsed = projectListResponseSchema.safeParse(response.data);

  if (!parsed.success) throw new ApiError('El servidor devolvió una lista de proyectos inválida.');

  return parsed.data.data;
}
