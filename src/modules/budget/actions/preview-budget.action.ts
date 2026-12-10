import { api } from '@/lib/api/client';
import { MULTIPART_HEADERS, toUploadFile } from '@/lib/api/multipart';
import { parseResponse } from '@/lib/api/parse-response';
import { XLSX_MIME } from '@/modules/budget/constants/budget.constants';
import type { BudgetFile } from '@/modules/budget/interfaces/budget-file.interface';
import type { BudgetPreview } from '@/modules/budget/interfaces/budget-preview.interface';
import { budgetPreviewResponseSchema } from '@/modules/budget/schemas/budget-preview.schema';

export async function previewBudgetAction(projectId: string, file: BudgetFile): Promise<BudgetPreview> {
  const formData = new FormData();
  formData.append('file', toUploadFile(file.uri, file.name, file.mimeType ?? XLSX_MIME));

  const response = await api.post<unknown>(`/projects/${projectId}/budget/preview`, formData, {
    headers: MULTIPART_HEADERS,
  });
  return parseResponse(
    budgetPreviewResponseSchema,
    response.data,
    'El servidor devolvió una vista previa de presupuesto inválida.',
  ).data;
}
