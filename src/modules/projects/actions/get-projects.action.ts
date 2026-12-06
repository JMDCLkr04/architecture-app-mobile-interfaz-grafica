import { z } from 'zod';

import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { projectListItemSchema } from '@/modules/projects/interfaces/project-list.interface';
import type { ProjectSyncBatch } from '@/modules/projects/interfaces/project-list.interface';

const projectListResponseSchema = z.object({
  data: z.object({
    projects: z.array(projectListItemSchema.extend({
      isActive: z.boolean(),
      createdAt: z.iso.datetime(),
    })),
    nextSince: z.iso.datetime({ precision: 3 }),
    mode: z.enum(['full', 'delta']),
  }),
});

export async function getProjectsAction(since: string | null, signal?: AbortSignal): Promise<ProjectSyncBatch> {
  const response = await api.get<unknown>('/projects/sync', {
    params: { since: since ?? undefined },
    signal,
  });
  const parsed = projectListResponseSchema.safeParse(response.data);
  if (!parsed.success) {
    throw new ApiError('El servidor devolvió una lista de proyectos inválida.');
  }

  return parsed.data.data;
}
