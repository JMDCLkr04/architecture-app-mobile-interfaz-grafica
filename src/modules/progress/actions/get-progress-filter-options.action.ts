import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { progressFilterOptionsResponseSchema } from '@/modules/progress/schemas/progress-filter-options.schema';
import type { ProgressFilterOptions } from '@/modules/progress/interfaces/progress-filter-options.interface';

export async function getProgressFilterOptionsAction(
  projectId: string,
  signal?: AbortSignal,
): Promise<ProgressFilterOptions> {
  const response = await api.get<unknown>(`/projects/${projectId}/progress/filter-options`, { signal });
  const parsed = progressFilterOptionsResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió opciones de filtro inválidas.');

  return parsed.data.data;
}
