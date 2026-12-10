import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { residentKeys } from '@/lib/query/keys/residents.keys';
import { useSessionStore } from '@/lib/session';
import { removeResidentAction } from '@/modules/projects/actions/remove-resident.action';

export function useRemoveResident(projectId: string) {
  const queryClient = useQueryClient();
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useMutation({
    mutationFn: () => removeResidentAction(projectId),
    onSuccess: ({ message }) => {
      void queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true });
      void queryClient.invalidateQueries({ queryKey: projectKeys.overview(userId) });
      void queryClient.invalidateQueries({ queryKey: residentKeys.all });
      Toast.show({ type: 'success', text1: message });
    },
  });
}
