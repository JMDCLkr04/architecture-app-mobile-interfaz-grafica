import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { progressEntryPageResponseSchema } from '@/modules/progress/schemas/progress-entry.schema';
import type { ProgressEntryPage, ProgressEntryQuery } from '@/modules/progress/interfaces/progress-entry.interface';

export async function getProgressEntriesAction(
  projectId: string,
  query: ProgressEntryQuery,
  signal?: AbortSignal,
): Promise<ProgressEntryPage> {
  const response = await api.get<unknown>(`/projects/${projectId}/progress`, { params: query, signal });
  const { data, metadata } = parseResponse(
    progressEntryPageResponseSchema,
    response.data,
    'El servidor devolvió un historial de avances inválido.',
  );
  return { entries: data, page: metadata.page, totalPages: metadata.totalPages };
}
