import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { progressFilterOptionsResponseSchema } from '@/modules/progress/schemas/progress-filter-options.schema';
import type { ProgressFilterOptions } from '@/modules/progress/interfaces/progress-filter-options.interface';

export async function getProgressFilterOptionsAction(
  projectId: string,
  signal?: AbortSignal,
): Promise<ProgressFilterOptions> {
  const response = await api.get<unknown>(`/projects/${projectId}/progress/filter-options`, { signal });
  return parseResponse(
    progressFilterOptionsResponseSchema,
    response.data,
    'El servidor devolvió opciones de filtro inválidas.',
  ).data;
}
