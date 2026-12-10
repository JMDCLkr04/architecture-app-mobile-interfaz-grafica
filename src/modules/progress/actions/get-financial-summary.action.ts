import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { financialSummaryResponseSchema } from '@/modules/progress/schemas/financial-summary.schema';
import type { FinancialSummary } from '@/modules/progress/interfaces/financial-summary.interface';

export async function getFinancialSummaryAction(projectId: string, signal?: AbortSignal): Promise<FinancialSummary> {
  const response = await api.get<unknown>(`/projects/${projectId}/progress/financial-summary`, { signal });
  return parseResponse(
    financialSummaryResponseSchema,
    response.data,
    'El servidor devolvió un resumen económico inválido.',
  ).data;
}
