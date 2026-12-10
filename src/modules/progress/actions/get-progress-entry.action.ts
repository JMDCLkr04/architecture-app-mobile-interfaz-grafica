import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { progressEntryResponseSchema } from '@/modules/progress/schemas/progress-entry.schema';
import type { ProgressEntry } from '@/modules/progress/interfaces/progress-entry.interface';

export async function getProgressEntryAction(
  projectId: string,
  progressId: string,
  signal?: AbortSignal,
): Promise<ProgressEntry> {
  const response = await api.get<unknown>(`/projects/${projectId}/progress/${progressId}`, { signal });
  return parseResponse(
    progressEntryResponseSchema,
    response.data,
    'El servidor devolvió un avance inválido.',
  ).data;
}
