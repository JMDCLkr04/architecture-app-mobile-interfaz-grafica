import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { projectKeys } from '@/lib/query/keys/projects.keys';
import { useSessionStore } from '@/lib/session';
import { deactivateProgressAction } from '@/modules/progress/actions/deactivate-progress.action';

export function useDeactivateProgress(projectId: string) {
  const queryClient = useQueryClient();
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useMutation({
    mutationFn: (progressId: string) => deactivateProgressAction(projectId, progressId),
    onSuccess: ({ message }) => {
      void queryClient.invalidateQueries({ queryKey: progressKeys.project(userId, projectId) });
      void queryClient.invalidateQueries({ queryKey: projectKeys.overview(userId) });
      Toast.show({ type: 'success', text1: message });
    },
  });
}
