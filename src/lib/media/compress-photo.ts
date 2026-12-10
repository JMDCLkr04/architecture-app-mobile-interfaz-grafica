import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';

import type { LocalPhoto } from '@/lib/media/local-photo.interface';

const MAX_SIDE_PX = 1600;
const JPEG_QUALITY = 0.7;

// Una foto de 4 MB queda en unos 300 KB: suficiente como evidencia y liviana para subir desde la obra.
export async function compressPhoto({ uri, width, height }: LocalPhoto): Promise<string> {
  const context = ImageManipulator.manipulate(uri);
  if (Math.max(width, height) > MAX_SIDE_PX) {
    context.resize(width >= height ? { width: MAX_SIDE_PX } : { height: MAX_SIDE_PX });
  }
  const image = await context.renderAsync();
  const saved = await image.saveAsync({ compress: JPEG_QUALITY, format: SaveFormat.JPEG });
  return saved.uri;
}
