import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { budgetItemResponseSchema } from '@/modules/budget/schemas/budget-item.schema';
import type { BudgetItem } from '@/modules/budget/interfaces/budget-item.interface';

export async function getBudgetItemAction(
  projectId: string,
  budgetItemId: string,
  signal?: AbortSignal,
): Promise<BudgetItem> {
  const response = await api.get<unknown>(`/projects/${projectId}/budget/items/${budgetItemId}`, { signal });
  const parsed = budgetItemResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió un rubro inválido.');

  return parsed.data.data;
}
