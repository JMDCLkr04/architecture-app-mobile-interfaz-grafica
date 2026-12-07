import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { removeResident } from '@/modules/projects/services/project-api.dependencies';

export function useRemoveResident(projectId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => removeResident(projectId),
    onSuccess: ({ message }) => {
      void queryClient.invalidateQueries({ queryKey: projectKeys.detail(projectId), exact: true });
      Toast.show({ type: 'success', text1: message });
    },
  });
}
