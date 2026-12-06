import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { projectSyncResponseSchema } from '@/modules/projects/schemas/project-list.schema';
import type { ProjectSyncBatch } from '@/modules/projects/interfaces/project-list.interface';

export async function getProjectsAction(since: string | null, signal?: AbortSignal): Promise<ProjectSyncBatch> {
  const response = await api.get<unknown>('/projects/sync', {
    params: { since: since ?? undefined },
    signal,
  });
  const parsed = projectSyncResponseSchema.safeParse(response.data);
  if (!parsed.success) {
    throw new ApiError('El servidor devolvió una lista de proyectos inválida.');
  }

  return parsed.data.data;
}
