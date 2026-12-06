import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { projectDetailResponseSchema } from '@/modules/projects/schemas/project-detail.schema';
import type { ProjectDetail } from '@/modules/projects/interfaces/project-detail.interface';

export async function getProjectAction(id: string, signal?: AbortSignal): Promise<ProjectDetail> {
  const response = await api.get<unknown>(`/projects/${id}`, { signal });
  const parsed = projectDetailResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió un detalle de obra inválido.');

  return parsed.data.data;
}
