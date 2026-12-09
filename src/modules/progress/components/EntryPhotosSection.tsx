import { Alert, StyleSheet, Text, View } from 'react-native';

import { useApiImageSource } from '@/lib/api/useApiImageSource';
import { colors, fontSize, spacing } from '@/lib/theme';
import { PhotoThumbnails } from '@/modules/progress/components/PhotoThumbnails';
import { MAX_PROGRESS_PHOTOS } from '@/modules/progress/constants/progress-photos.constants';
import { useProgressPhotos } from '@/modules/progress/hooks/mutations/useProgressPhotos';
import { usePhotoSource } from '@/modules/progress/hooks/usePhotoSource';
import type { ProgressEntry } from '@/modules/progress/interfaces/progress-entry.interface';

interface EntryPhotosSectionProps {
  projectId: string;
  entry: ProgressEntry;
}

// Las fotos de un avance existente se suben y se quitan al momento, sin esperar a "Guardar cambios".
export function EntryPhotosSection({ projectId, entry }: EntryPhotosSectionProps) {
  const toSource = useApiImageSource();
  const { upload, remove } = useProgressPhotos(projectId, entry.id);
  const choose = usePhotoSource((photos) => upload.mutate(photos));
  const free = MAX_PROGRESS_PHOTOS - entry.photos.length;

  const confirmRemove = (photoId: string) =>
    Alert.alert('Quitar foto', 'La foto se borrará del avance. ¿Continuar?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Quitar', style: 'destructive', onPress: () => remove.mutate(photoId) },
    ]);

  return (
    <View style={styles.section}>
      <Text style={styles.label}>Fotos ({entry.photos.length}/{MAX_PROGRESS_PHOTOS})</Text>
      <PhotoThumbnails
        photos={entry.photos.map((photo) => ({ key: photo.id, source: toSource(photo.url) }))}
        canAdd={free > 0}
        isBusy={upload.isPending || remove.isPending}
        onAdd={() => choose(free)}
        onRemove={confirmRemove}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm },
  label: { fontSize: fontSize.label, color: colors.muted },
});
