import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { progressEntryPageResponseSchema } from '@/modules/progress/schemas/progress-entry.schema';
import type { ProgressEntryPage, ProgressEntryQuery } from '@/modules/progress/interfaces/progress-entry.interface';

export async function getProgressEntriesAction(
  projectId: string,
  query: ProgressEntryQuery,
  signal?: AbortSignal,
): Promise<ProgressEntryPage> {
  const response = await api.get<unknown>(`/projects/${projectId}/progress`, { params: query, signal });
  const parsed = progressEntryPageResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió un historial de avances inválido.');

  const { data, metadata } = parsed.data;
  return { entries: data, page: metadata.page, totalPages: metadata.totalPages };
}
