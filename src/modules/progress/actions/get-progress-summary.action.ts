import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { progressSummaryResponseSchema } from '@/modules/progress/schemas/progress-summary.schema';
import type { ProgressSummary } from '@/modules/progress/interfaces/progress-summary.interface';

export async function getProgressSummaryAction(projectId: string, signal?: AbortSignal): Promise<ProgressSummary> {
  const response = await api.get<unknown>(`/projects/${projectId}/progress/summary`, { signal });
  const parsed = progressSummaryResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió un resumen de avance inválido.');

  return parsed.data.data;
}
