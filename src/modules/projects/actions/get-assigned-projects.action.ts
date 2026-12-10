import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { projectListResponseSchema } from '@/modules/projects/schemas/project-list.schema';
import type { ProjectListItem } from '@/modules/projects/interfaces/project-list.interface';

export async function getAssignedProjectsAction(signal?: AbortSignal): Promise<ProjectListItem[]> {
  const response = await api.get<unknown>('/projects/assigned', { signal });
  return parseResponse(
    projectListResponseSchema,
    response.data,
    'El servidor devolvió una lista de obras asignadas inválida.',
  ).data;
}
