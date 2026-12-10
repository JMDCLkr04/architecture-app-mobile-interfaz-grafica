import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import type { MessageResponse } from '@/lib/api/message-response.schema';
import { progressKeys } from '@/lib/query/keys/progress.keys';
import { projectKeys } from '@/lib/query/keys/projects.keys';
import { useSessionStore } from '@/lib/session';
import { deactivateProgressAction } from '@/modules/progress/actions/deactivate-progress.action';
import type { PhotoChanges } from '@/modules/progress/interfaces/photo-changes.interface';
import type { ProgressEntry } from '@/modules/progress/interfaces/progress-entry.interface';
import type { ProgressFormValues } from '@/modules/progress/schemas/progress-form.schema';
import { updateProgress } from '@/modules/progress/services/update-progress.service';

interface UpdateProgressInput {
  form: ProgressFormValues;
  photoChanges: PhotoChanges;
}

// Editar o anular un avance cambia los avances de la obra y su resumen.
export function useProgressEntryMutations(projectId: string, entry: ProgressEntry) {
  const queryClient = useQueryClient();
  const userId = useSessionStore((state) => state.session?.userId ?? null);

  const onSuccess = ({ message }: MessageResponse) => {
    void queryClient.invalidateQueries({ queryKey: progressKeys.project(userId, projectId) });
    void queryClient.invalidateQueries({ queryKey: projectKeys.overview(userId) });
    Toast.show({ type: 'success', text1: message });
  };

  const update = useMutation({
    mutationFn: ({ form, photoChanges }: UpdateProgressInput) => updateProgress(projectId, entry, form, photoChanges),
    onSuccess,
  });
  const deactivate = useMutation({
    mutationFn: () => deactivateProgressAction(projectId, entry.id),
    onSuccess,
  });

  return { update, deactivate };
}
