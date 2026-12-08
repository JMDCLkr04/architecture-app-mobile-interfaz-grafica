import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { projectOverviewListResponseSchema } from '@/modules/projects/schemas/project-overview.schema';
import type { ProjectOverview } from '@/modules/projects/interfaces/project-overview.interface';

export async function getProjectOverviewsAction(signal?: AbortSignal): Promise<ProjectOverview[]> {
  const response = await api.get<unknown>('/projects/overview', { signal });
  const parsed = projectOverviewListResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió un resumen de obras inválido.');

  return parsed.data.data;
}
