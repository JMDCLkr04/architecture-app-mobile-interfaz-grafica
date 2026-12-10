import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { projectListResponseSchema } from '@/modules/projects/schemas/project-list.schema';
import type { ProjectListItem } from '@/modules/projects/interfaces/project-list.interface';

export async function getProjectsAction(signal?: AbortSignal): Promise<ProjectListItem[]> {
  const response = await api.get<unknown>('/projects', { signal });
  const parsed = projectListResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una lista de obras inválida.');

  return parsed.data.data;
}
