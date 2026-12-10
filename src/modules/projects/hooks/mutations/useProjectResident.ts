import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { residentKeys } from '@/lib/query/keys/residents.keys';
import { useSessionStore } from '@/lib/session';
import { assignResidentAction } from '@/modules/projects/actions/assign-resident.action';
import { removeResidentAction } from '@/modules/projects/actions/remove-resident.action';

export function useProjectResident(projectId: string) {
  const queryClient = useQueryClient();
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  const onSuccess = ({ message }: { message: string }) => {
    void queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true });
    void queryClient.invalidateQueries({ queryKey: projectKeys.overview(userId) });
    void queryClient.invalidateQueries({ queryKey: residentKeys.all });
    Toast.show({ type: 'success', text1: message });
  };

  const assignMutation = useMutation({
    mutationFn: (residentId: string) => assignResidentAction(projectId, { residentId }),
    onSuccess,
  });
  const removeMutation = useMutation({
    mutationFn: () => removeResidentAction(projectId),
    onSuccess,
  });

  return {
    isSaving: assignMutation.isPending || removeMutation.isPending,
    assign: (residentId: string) => assignMutation.mutate(residentId),
    remove: () => removeMutation.mutate(),
  };
}
