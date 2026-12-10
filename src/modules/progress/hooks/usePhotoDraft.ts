import { useState } from 'react';

import { MAX_PROGRESS_PHOTOS } from '@/modules/progress/constants/progress-photos.constants';
import type { LocalPhoto } from '@/lib/media/local-photo.interface';
import type { PhotoChanges } from '@/modules/progress/interfaces/photo-changes.interface';
import type { ProgressEntry } from '@/modules/progress/interfaces/progress-entry.interface';

type SavedPhoto = ProgressEntry['photos'][number];

// Las fotos se quitan y agregan en memoria; nada llega al servidor hasta guardar.
export function usePhotoDraft(savedPhotos: SavedPhoto[]) {
  const [removedPhotoIds, setRemovedPhotoIds] = useState<string[]>([]);
  const [newPhotos, setNewPhotos] = useState<LocalPhoto[]>([]);

  const keptPhotos = savedPhotos.filter((photo) => !removedPhotoIds.includes(photo.id));
  const changes: PhotoChanges = { removedPhotoIds, newPhotos };

  return {
    keptPhotos,
    newPhotos,
    changes,
    freeSlots: MAX_PROGRESS_PHOTOS - keptPhotos.length - newPhotos.length,
    add: (photos: LocalPhoto[]) => setNewPhotos((current) => [...current, ...photos]),
    removeSaved: (photoId: string) => setRemovedPhotoIds((current) => [...current, photoId]),
    removeNew: (uri: string) => setNewPhotos((current) => current.filter((photo) => photo.uri !== uri)),
  };
}
