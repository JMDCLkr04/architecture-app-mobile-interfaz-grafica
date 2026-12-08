import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { residentKeys } from '@/lib/query/keys/residents.keys';
import { removeResident } from '@/modules/projects/services/project-api.dependencies';

export function useRemoveResident(projectId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => removeResident(projectId),
    onSuccess: ({ message }) => {
      void queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true });
      void queryClient.invalidateQueries({ queryKey: residentKeys.all });
      Toast.show({ type: 'success', text1: message });
    },
  });
}
