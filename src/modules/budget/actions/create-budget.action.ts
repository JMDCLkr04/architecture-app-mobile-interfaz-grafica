import { api } from '@/lib/api/client';
import { parseResponse } from '@/lib/api/parse-response';
import { messageResponseSchema } from '@/lib/api/message-response.schema';
import type { MessageResponse } from '@/lib/api/message-response.schema';
import type { CreateBudgetPayload } from '@/modules/budget/interfaces/create-budget.interface';

export async function createBudgetAction(projectId: string, payload: CreateBudgetPayload): Promise<MessageResponse> {
  const response = await api.post<unknown>(`/projects/${projectId}/budget`, payload);
  return parseResponse(
    messageResponseSchema,
    response.data,
    'El servidor devolvió una respuesta inválida al guardar el presupuesto.',
  );
}
