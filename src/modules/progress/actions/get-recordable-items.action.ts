import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { recordableItemListResponseSchema } from '@/modules/progress/schemas/recordable-item.schema';
import type { RecordableItem, RecordableItemsQuery } from '@/modules/progress/interfaces/recordable-item.interface';

export async function getRecordableItemsAction(
  projectId: string,
  query: RecordableItemsQuery,
  signal?: AbortSignal,
): Promise<RecordableItem[]> {
  const response = await api.get<unknown>(`/projects/${projectId}/progress/budget-items`, { params: query, signal });
  const parsed = recordableItemListResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una lista de rubros inválida.');

  return parsed.data.data;
}
