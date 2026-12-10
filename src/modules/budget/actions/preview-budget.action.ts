import { api } from '@/lib/api/client';
import { MULTIPART_HEADERS } from '@/lib/api/multipart';
import { parseResponse } from '@/lib/api/parse-response';
import { XLSX_MIME } from '@/modules/budget/constants/budget.constants';
import type { BudgetFile } from '@/modules/budget/interfaces/budget-file.interface';
import type { BudgetPreview } from '@/modules/budget/interfaces/budget-preview.interface';
import { budgetPreviewResponseSchema } from '@/modules/budget/schemas/budget-preview.schema';

export async function previewBudgetAction(projectId: string, file: BudgetFile): Promise<BudgetPreview> {
  const formData = new FormData();
  // React Native sube archivos con este objeto { uri, name, type } en lugar de un Blob.
  formData.append('file', { uri: file.uri, name: file.name, type: file.mimeType ?? XLSX_MIME } as unknown as Blob);

  const response = await api.post<unknown>(`/projects/${projectId}/budget/preview`, formData, {
    headers: MULTIPART_HEADERS,
  });
  return parseResponse(
    budgetPreviewResponseSchema,
    response.data,
    'El servidor devolvió una vista previa de presupuesto inválida.',
  ).data;
}
