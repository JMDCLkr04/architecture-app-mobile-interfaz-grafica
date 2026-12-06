import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { projectKeys } from '@/lib/query/keys/projects.keys';
import { getSession } from '@/lib/session';
import { saveProject } from '@/modules/projects/services/project-api.dependencies';

export const useCreateProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveProject,
    onMutate: () => getSession()?.userId ?? null,
    onSuccess: (res, _payload, userId) => {
      if (userId) {
        void queryClient.invalidateQueries({ queryKey: projectKeys.refresh(userId), exact: true });
      }
      Toast.show({ type: 'success', text1: res.message });
    },
  });
};
