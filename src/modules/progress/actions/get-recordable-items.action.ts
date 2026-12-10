import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { recordableItemListResponseSchema } from '@/modules/progress/schemas/recordable-item.schema';
import type { RecordableItem, RecordableItemsQuery } from '@/modules/progress/interfaces/recordable-item.interface';

export async function getRecordableItemsAction(
  projectId: string,
  query: RecordableItemsQuery,
  signal?: AbortSignal,
): Promise<RecordableItem[]> {
  const response = await api.get<unknown>(`/projects/${projectId}/progress/budget-items`, { params: query, signal });
  return parseResponse(
    recordableItemListResponseSchema,
    response.data,
    'El servidor devolvió una lista de rubros inválida.',
  ).data;
}
