import { useMutation } from '@tanstack/react-query';

import { previewBudgetAction } from '@/modules/budget/actions/preview-budget.action';
import type { BudgetFile } from '@/modules/budget/interfaces/budget-file.interface';

export function usePreviewBudget(projectId: string) {
  return useMutation({
    mutationFn: (file: BudgetFile) => previewBudgetAction(projectId, file),
    meta: { showsErrorInline: true },
  });
}
