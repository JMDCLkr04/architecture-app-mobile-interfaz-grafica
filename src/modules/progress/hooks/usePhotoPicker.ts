import { Alert } from 'react-native';

import { pickPhotos } from '@/lib/media/pick-photos';
import type { LocalPhoto } from '@/lib/media/local-photo.interface';

const DENIED_TITLE = 'Sin permiso de galería';
const DENIED_MESSAGE = 'Activa el permiso de fotos en los ajustes del teléfono para adjuntarlas al avance.';

// Abre la galería y entrega como máximo `limit` fotos.
export function usePhotoPicker(onPicked: (photos: LocalPhoto[]) => void) {
  return async (limit: number) => {
    const result = await pickPhotos(limit);
    if (result.status === 'denied') Alert.alert(DENIED_TITLE, DENIED_MESSAGE);
    if (result.status === 'picked') onPicked(result.photos);
  };
}
