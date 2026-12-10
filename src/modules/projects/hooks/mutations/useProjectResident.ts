import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import type { MessageResponse } from '@/lib/api/message-response.schema';
import { projectKeys } from '@/lib/query/keys/projects.keys';
import { residentKeys } from '@/lib/query/keys/residents.keys';
import { selectUserId, useSessionStore } from '@/lib/session';
import { assignResidentAction } from '@/modules/projects/actions/assign-resident.action';
import { removeResidentAction } from '@/modules/projects/actions/remove-resident.action';

export function useProjectResident(projectId: string) {
  const queryClient = useQueryClient();
  const userId = useSessionStore(selectUserId);

  const onSuccess = ({ message }: MessageResponse) => {
    void queryClient.invalidateQueries({ queryKey: projectKeys.detail(userId, projectId), exact: true });
    void queryClient.invalidateQueries({ queryKey: projectKeys.overview(userId) });
    void queryClient.invalidateQueries({ queryKey: residentKeys.all });
    Toast.show({ type: 'success', text1: message });
  };

  const assignMutation = useMutation({
    mutationFn: (residentId: string) => assignResidentAction(projectId, residentId),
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
