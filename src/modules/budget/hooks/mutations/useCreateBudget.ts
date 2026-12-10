import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { projectKeys } from '@/lib/query/keys/projects.keys';
import { createBudgetAction } from '@/modules/budget/actions/create-budget.action';
import type { BudgetPreview } from '@/modules/budget/interfaces/budget-preview.interface';
import { toCreateBudgetPayload } from '@/modules/budget/utils/budget.mapper';

export function useCreateBudget(projectId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (preview: BudgetPreview) => createBudgetAction(projectId, toCreateBudgetPayload(preview)),
    onSuccess: ({ message }) => {
      void queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true });
      void queryClient.invalidateQueries({ queryKey: progressKeys.all });
      Toast.show({ type: 'success', text1: message });
    },
  });
}
