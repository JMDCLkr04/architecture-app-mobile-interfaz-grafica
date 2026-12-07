import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { assignedProjectsResponseSchema } from '@/modules/projects/schemas/assigned-projects.schema';
import type { ProjectListItem } from '@/modules/projects/interfaces/project-list.interface';

export async function getAssignedProjectsAction(signal?: AbortSignal): Promise<ProjectListItem[]> {
  const response = await api.get<unknown>('/projects/assigned', { signal });
  const parsed = assignedProjectsResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una lista de obras asignadas inválida.');

  return parsed.data.data;
}
