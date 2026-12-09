import { useMutation, useQueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

import { progressKeys } from '@/lib/query/keys/progress.keys';
import { useSessionStore } from '@/lib/session';
import { deleteProgressPhoto, uploadProgressPhotos } from '@/modules/progress/services/progress-api.dependencies';
import type { LocalPhoto } from '@/lib/media/local-photo.interface';

// Subir o quitar una foto cambia el avance y los listados donde aparece.
export function useProgressPhotos(projectId: string, progressId: string) {
  const queryClient = useQueryClient();
  const userId = useSessionStore((state) => state.userId);
  const onSuccess = ({ message }: { message: string }) => {
    void queryClient.invalidateQueries({ queryKey: progressKeys.project(userId, projectId) });
    Toast.show({ type: 'success', text1: message });
  };
  const onError = (error: Error) => Toast.show({ type: 'error', text1: error.message });

  const upload = useMutation({
    mutationFn: (photos: LocalPhoto[]) => uploadProgressPhotos(projectId, progressId, photos),
    onSuccess,
    onError,
  });
  const remove = useMutation({
    mutationFn: (photoId: string) => deleteProgressPhoto(projectId, progressId, photoId),
    onSuccess,
    onError,
  });

  return { upload, remove };
}
