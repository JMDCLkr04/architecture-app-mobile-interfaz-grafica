import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { projectKeys } from '@/lib/query/keys/projects.keys';
import { useSessionStore } from '@/lib/session';
import { registerProgress } from '@/modules/progress/services/progress-api.dependencies';
import type { LocalPhoto } from '@/lib/media/local-photo.interface';
import type { ProgressFormValues } from '@/modules/progress/schemas/progress-form.schema';

interface RegisterProgressInput {
  form: ProgressFormValues;
  photos: LocalPhoto[];
}

export function useRegisterProgress(projectId: string) {
  const queryClient = useQueryClient();
  const userId = useSessionStore((state) => state.userId);

  return useMutation({
    mutationFn: ({ form, photos }: RegisterProgressInput) => registerProgress(projectId, form, photos),
    onSuccess: ({ message }) => {
      void queryClient.invalidateQueries({ queryKey: progressKeys.project(userId, projectId) });
      void queryClient.invalidateQueries({ queryKey: projectKeys.overview(userId) });
      Toast.show({ type: 'success', text1: message });
    },
  });
}
