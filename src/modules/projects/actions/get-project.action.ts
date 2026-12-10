import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { projectDetailResponseSchema } from '@/modules/projects/schemas/project-detail.schema';
import type { ProjectDetail } from '@/modules/projects/interfaces/project-detail.interface';

export async function getProjectAction(id: string, signal?: AbortSignal): Promise<ProjectDetail> {
  const response = await api.get<unknown>(`/projects/${id}`, { signal });
  return parseResponse(
    projectDetailResponseSchema,
    response.data,
    'El servidor devolvió un detalle de obra inválido.',
  ).data;
}
