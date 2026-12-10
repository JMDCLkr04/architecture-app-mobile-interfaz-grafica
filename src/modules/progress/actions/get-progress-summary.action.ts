import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { progressSummaryResponseSchema } from '@/modules/progress/schemas/progress-summary.schema';
import type { ProgressSummary } from '@/modules/progress/interfaces/progress-summary.interface';

export async function getProgressSummaryAction(projectId: string, signal?: AbortSignal): Promise<ProgressSummary> {
  const response = await api.get<unknown>(`/projects/${projectId}/progress/summary`, { signal });
  return parseResponse(
    progressSummaryResponseSchema,
    response.data,
    'El servidor devolvió un resumen de avance inválido.',
  ).data;
}
