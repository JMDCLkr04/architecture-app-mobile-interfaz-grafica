import * as ImagePicker from 'expo-image-picker';

import type { LocalPhoto } from '@/lib/media/local-photo.interface';

export type PickPhotosResult =
  | { status: 'picked'; photos: LocalPhoto[] }
  | { status: 'cancelled' }
  | { status: 'denied' };

// quality 1: la compresión se hace una sola vez, al subir.
const PICKER_OPTIONS: ImagePicker.ImagePickerOptions = { mediaTypes: ['images'], quality: 1 };

export async function takePhoto(): Promise<PickPhotosResult> {
  const permission = await ImagePicker.requestCameraPermissionsAsync();
  if (!permission.granted) return { status: 'denied' };
  return toResult(await ImagePicker.launchCameraAsync(PICKER_OPTIONS));
}

export async function pickPhotos(limit: number): Promise<PickPhotosResult> {
  return toResult(await ImagePicker.launchImageLibraryAsync({
    ...PICKER_OPTIONS,
    allowsMultipleSelection: limit > 1,
    selectionLimit: limit,
  }));
}

function toResult(result: ImagePicker.ImagePickerResult): PickPhotosResult {
  if (result.canceled) return { status: 'cancelled' };
  return { status: 'picked', photos: result.assets.map(({ uri, width, height }) => ({ uri, width, height })) };
}
