import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { projectOverviewListResponseSchema } from '@/modules/projects/schemas/project-overview.schema';
import type { ProjectOverview } from '@/modules/projects/interfaces/project-overview.interface';

export async function getProjectOverviewsAction(signal?: AbortSignal): Promise<ProjectOverview[]> {
  const response = await api.get<unknown>('/projects/overview', { signal });
  return parseResponse(
    projectOverviewListResponseSchema,
    response.data,
    'El servidor devolvió un resumen de obras inválido.',
  ).data;
}
