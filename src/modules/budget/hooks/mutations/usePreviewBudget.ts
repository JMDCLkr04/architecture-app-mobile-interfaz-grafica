import { ApiError } from '@/lib/api/error';
import { useMutation } from '@tanstack/react-query';
import { previewBudgetAction } from '../../actions/preview-budget.action';
import type { BudgetFile } from '../../interfaces/budget-file.interface';
import { BudgetPreview } from '../../interfaces/budget-preview.interface';

export const usePreviewBudget = (projectId: string) =>
  useMutation<BudgetPreview, ApiError, BudgetFile>({
    mutationFn: (file) => previewBudgetAction(projectId, file),
  });
