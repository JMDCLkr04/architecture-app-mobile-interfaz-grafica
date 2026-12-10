import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { projectKeys } from '@/lib/query/keys/projects.keys';
import { useSessionStore } from '@/lib/session';
import { saveProgressChanges } from '@/modules/progress/services/progress-api.dependencies';
import type { PhotoChanges } from '@/modules/progress/interfaces/photo-changes.interface';
import type { ProgressEntry } from '@/modules/progress/interfaces/progress-entry.interface';
import type { ProgressFormValues } from '@/modules/progress/schemas/progress-form.schema';

interface UpdateProgressInput {
  form: ProgressFormValues;
  photoChanges: PhotoChanges;
}

export function useUpdateProgress(projectId: string, entry: ProgressEntry) {
  const queryClient = useQueryClient();
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  return useMutation({
    mutationFn: ({ form, photoChanges }: UpdateProgressInput) =>
      saveProgressChanges(projectId, entry, form, photoChanges),
    onSuccess: ({ message }) => {
      void queryClient.invalidateQueries({ queryKey: progressKeys.project(userId, projectId) });
      void queryClient.invalidateQueries({ queryKey: projectKeys.overview(userId) });
      Toast.show({ type: 'success', text1: message });
    },
  });
}
