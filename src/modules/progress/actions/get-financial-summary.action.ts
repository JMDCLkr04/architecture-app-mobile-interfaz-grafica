import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { financialSummaryResponseSchema } from '@/modules/progress/schemas/financial-summary.schema';
import type { FinancialSummary } from '@/modules/progress/interfaces/financial-summary.interface';

export async function getFinancialSummaryAction(projectId: string, signal?: AbortSignal): Promise<FinancialSummary> {
  const response = await api.get<unknown>(`/projects/${projectId}/progress/financial-summary`, { signal });
  const parsed = financialSummaryResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió un resumen económico inválido.');

  return parsed.data.data;
}
