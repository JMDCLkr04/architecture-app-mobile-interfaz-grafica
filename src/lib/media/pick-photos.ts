import * as ImagePicker from 'expo-image-picker';

import type { LocalPhoto } from '@/lib/media/local-photo.interface';

export type PickPhotosResult =
  | { status: 'picked'; photos: LocalPhoto[] }
  | { status: 'cancelled' }
  | { status: 'denied' };

// quality 1: la compresión se hace una sola vez, al enviar.
export async function pickPhotos(limit: number): Promise<PickPhotosResult> {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) return { status: 'denied' };

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    quality: 1,
    allowsMultipleSelection: limit > 1,
    selectionLimit: limit,
  });
  if (result.canceled) return { status: 'cancelled' };

  return {
    status: 'picked',
    photos: result.assets.slice(0, limit).map(({ uri, width, height }) => ({ uri, width, height })),
  };
}
