import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useSessionStore } from '@/lib/session';
import { LOCATION_NOTICES } from '@/modules/progress/constants/progress.constants';
import { registerProgress } from '@/modules/progress/services/progress-api.dependencies';
import type { ProgressFormValues } from '@/modules/progress/schemas/progress-form.schema';

export function useRegisterProgress(projectId: string) {
  const queryClient = useQueryClient();
  const userId = useSessionStore((state) => state.userId);

  return useMutation({
    mutationFn: (form: ProgressFormValues) => registerProgress(projectId, form),
    onSuccess: ({ message, locationStatus }) => {
      void queryClient.invalidateQueries({ queryKey: progressKeys.project(userId, projectId) });
      Toast.show({ type: 'success', text1: message, text2: LOCATION_NOTICES[locationStatus] });
    },
  });
}
