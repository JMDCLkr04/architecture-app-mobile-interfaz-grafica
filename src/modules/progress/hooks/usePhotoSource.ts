import { Alert } from 'react-native';

import { pickPhotos, takePhoto } from '@/lib/media/pick-photos';
import type { LocalPhoto } from '@/lib/media/local-photo.interface';
import type { PickPhotosResult } from '@/lib/media/pick-photos';

const DENIED_MESSAGE = 'Activa el permiso de cámara en los ajustes del teléfono para tomar fotos del avance.';

// Ofrece cámara o galería y entrega como máximo `limit` fotos.
export function usePhotoSource(onPicked: (photos: LocalPhoto[]) => void) {
  const handle = (result: PickPhotosResult, limit: number) => {
    if (result.status === 'denied') Alert.alert('Sin permiso de cámara', DENIED_MESSAGE);
    if (result.status === 'picked') onPicked(result.photos.slice(0, limit));
  };

  return (limit: number) =>
    Alert.alert('Agregar foto', undefined, [
      { text: 'Tomar foto', onPress: () => void takePhoto().then((result) => handle(result, limit)) },
      { text: 'Elegir de la galería', onPress: () => void pickPhotos(limit).then((result) => handle(result, limit)) },
      { text: 'Cancelar', style: 'cancel' },
    ]);
}
