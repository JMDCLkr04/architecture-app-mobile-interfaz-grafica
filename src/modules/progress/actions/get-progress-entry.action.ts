import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { progressEntryResponseSchema } from '@/modules/progress/schemas/progress-entry.schema';
import type { ProgressEntry } from '@/modules/progress/interfaces/progress-entry.interface';

export async function getProgressEntryAction(
  projectId: string,
  progressId: string,
  signal?: AbortSignal,
): Promise<ProgressEntry> {
  const response = await api.get<unknown>(`/projects/${projectId}/progress/${progressId}`, { signal });
  const parsed = progressEntryResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió un avance inválido.');

  return parsed.data.data;
}
