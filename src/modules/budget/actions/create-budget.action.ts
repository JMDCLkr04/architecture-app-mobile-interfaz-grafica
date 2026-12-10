import { api } from '@/lib/api/client';
import { ApiError } from '@/lib/api/error';
import { messageResponseSchema } from '@/lib/api/message-response.schema';
import type { MessageResponse } from '@/lib/api/message-response.schema';
import type { CreateBudgetPayload } from '@/modules/budget/interfaces/create-budget.interface';

export async function createBudgetAction(projectId: string, payload: CreateBudgetPayload): Promise<MessageResponse> {
  const response = await api.post<unknown>(`/projects/${projectId}/budget`, payload);
  const parsed = messageResponseSchema.safeParse(response.data);
  if (!parsed.success) throw new ApiError('El servidor devolvió una respuesta inválida al guardar el presupuesto.');

  return parsed.data;
}
