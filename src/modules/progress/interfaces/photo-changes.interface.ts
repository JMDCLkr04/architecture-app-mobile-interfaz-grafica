import type { LocalPhoto } from '@/lib/media/local-photo.interface';

// Cambios de fotos de un avance que se envían junto con "Guardar cambios".
export interface PhotoChanges {
  removedPhotoIds: string[];
  newPhotos: LocalPhoto[];
}
