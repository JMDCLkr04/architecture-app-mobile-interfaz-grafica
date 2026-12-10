import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { budgetItemResponseSchema } from '@/modules/budget/schemas/budget-item.schema';
import type { BudgetItem } from '@/modules/budget/interfaces/budget-item.interface';

export async function getBudgetItemAction(
  projectId: string,
  budgetItemId: string,
  signal?: AbortSignal,
): Promise<BudgetItem> {
  const response = await api.get<unknown>(`/projects/${projectId}/budget/items/${budgetItemId}`, { signal });
  return parseResponse(
    budgetItemResponseSchema,
    response.data,
    'El servidor devolvió un rubro inválido.',
  ).data;
}
