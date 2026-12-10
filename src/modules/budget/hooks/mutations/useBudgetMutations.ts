import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import type { MessageResponse } from '@/lib/api/message-response.schema';
import { progressKeys } from '@/lib/query/keys/progress.keys';
import { projectKeys } from '@/lib/query/keys/projects.keys';
import { selectUserId, useSessionStore } from '@/lib/session';
import { createBudgetAction } from '@/modules/budget/actions/create-budget.action';
import { deleteBudgetAction } from '@/modules/budget/actions/delete-budget.action';
import type { BudgetPreview } from '@/modules/budget/interfaces/budget-preview.interface';
import { toCreateBudgetPayload } from '@/modules/budget/utils/budget.mapper';

// Guardar o eliminar el presupuesto cambia el detalle de la obra y su avance.
export function useBudgetMutations(projectId: string) {
  const queryClient = useQueryClient();
  const userId = useSessionStore(selectUserId);

  const onSuccess = ({ message }: MessageResponse) => {
    void queryClient.invalidateQueries({ queryKey: projectKeys.detail(userId, projectId), exact: true });
    void queryClient.invalidateQueries({ queryKey: progressKeys.all });
    Toast.show({ type: 'success', text1: message });
  };

  const create = useMutation({
    mutationFn: (preview: BudgetPreview) => createBudgetAction(projectId, toCreateBudgetPayload(preview)),
    onSuccess,
  });
  const remove = useMutation({
    mutationFn: () => deleteBudgetAction(projectId),
    onSuccess,
  });

  return { create, remove };
}
