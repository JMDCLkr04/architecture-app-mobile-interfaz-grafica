import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { projectKeys } from '@/lib/query/keys/projects.keys';
import { deleteBudgetAction } from '@/modules/budget/actions/delete-budget.action';

export function useDeleteBudget(projectId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => deleteBudgetAction(projectId),
    onSuccess: ({ message }) => {
      void queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true });
      void queryClient.invalidateQueries({ queryKey: progressKeys.all });
      Toast.show({ type: 'success', text1: message });
    },
  });
}
