import { api } from '@/lib/api/client';
import { toPage } from '@/lib/api/pagination';
import type { Page } from '@/lib/api/pagination';
import { parseResponse } from '@/lib/api/parse-response';
import { progressEntryPageResponseSchema } from '@/modules/progress/schemas/progress-entry.schema';
import type { ProgressEntry, ProgressEntryFilters } from '@/modules/progress/interfaces/progress-entry.interface';

const PROGRESS_PAGE_SIZE = 20;

export async function getProgressEntriesAction(
  projectId: string,
  filters: ProgressEntryFilters,
  page: number,
  signal?: AbortSignal,
): Promise<Page<ProgressEntry>> {
  const response = await api.get<unknown>(`/projects/${projectId}/progress`, {
    params: { ...filters, page, limit: PROGRESS_PAGE_SIZE },
    signal,
  });
  return toPage(
    parseResponse(progressEntryPageResponseSchema, response.data, 'El servidor devolvió un historial de avances inválido.'),
  );
}
