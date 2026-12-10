import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { createProjectAction } from '@/modules/projects/actions/create-project.action';

export function useCreateProject() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProjectAction,
    onSuccess: (res) => {
      void queryClient.invalidateQueries({ queryKey: projectKeys.all });
      Toast.show({ type: 'success', text1: res.message });
    },
    meta: { showsErrorInline: true },
  });
}
