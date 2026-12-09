import { Image } from 'expo-image';
import type { ImageSource } from 'expo-image';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, radius, spacing } from '@/lib/theme';

export interface Thumbnail {
  key: string;
  source: ImageSource;
}

interface PhotoThumbnailsProps {
  photos: Thumbnail[];
  size?: number;
  canAdd?: boolean;
  isBusy?: boolean;
  onAdd?: () => void;
  onRemove?: (key: string) => void;
}

export function PhotoThumbnails({ photos, size = 88, canAdd = false, isBusy = false, onAdd, onRemove }: PhotoThumbnailsProps) {
  const box = { width: size, height: size };

  return (
    <View style={styles.row}>
      {photos.map((photo) => (
        <View key={photo.key} style={box}>
          <Image source={photo.source} style={[styles.image, box]} contentFit="cover" transition={150} />
          {onRemove && (
            <Pressable
              accessibilityLabel="Quitar foto"
              onPress={() => onRemove(photo.key)}
              style={styles.remove}
              hitSlop={8}
            >
              <Text style={styles.removeText}>✕</Text>
            </Pressable>
          )}
        </View>
      ))}
      {isBusy && <View style={[styles.add, box]}><ActivityIndicator /></View>}
      {canAdd && !isBusy && onAdd && (
        <Pressable accessibilityLabel="Agregar foto" onPress={onAdd} style={[styles.add, box]}>
          <Text style={styles.addText}>+</Text>
          <Text style={styles.caption}>Foto</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  image: { borderRadius: radius.md, backgroundColor: colors.track },
  remove: {
    position: 'absolute', top: spacing.xs, right: spacing.xs, width: 24, height: 24, borderRadius: 12,
    backgroundColor: 'rgba(0,0,0,0.6)', alignItems: 'center', justifyContent: 'center',
  },
  removeText: { color: colors.onPrimary, fontSize: fontSize.caption, fontWeight: '700' },
  add: {
    borderWidth: 1, borderStyle: 'dashed', borderColor: colors.muted, borderRadius: radius.md,
    alignItems: 'center', justifyContent: 'center',
  },
  addText: { fontSize: fontSize.title, color: colors.muted },
  caption: { fontSize: fontSize.caption, color: colors.muted },
});
