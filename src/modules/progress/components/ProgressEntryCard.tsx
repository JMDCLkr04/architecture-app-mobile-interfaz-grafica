import { Pressable, StyleSheet, Text } from 'react-native';

import { formatDateTime, formatQuantity } from '@/lib/format';
import { colors, fontSize, radius, spacing } from '@/lib/theme';
import type { ProgressEntry } from '@/modules/progress/interfaces/progress-entry.interface';

interface ProgressEntryCardProps {
  entry: ProgressEntry;
  onPress: (entryId: string) => void;
}

export function ProgressEntryCard({ entry, onPress }: ProgressEntryCardProps) {
  const { budgetItem } = entry;
  const hasLocation = entry.latitude !== null && entry.longitude !== null;

  return (
    <Pressable onPress={() => onPress(entry.id)} style={styles.card}>
      <Text style={styles.title}>
        {budgetItem.code ? `${budgetItem.code} · ` : ''}
        {budgetItem.description}
      </Text>
      <Text>{formatQuantity(entry.quantity)} {budgetItem.unit}</Text>
      {entry.notes && <Text>{entry.notes}</Text>}
      <Text style={styles.caption}>
        {formatDateTime(entry.recordedAt)} · {entry.recordedBy.fullName}
      </Text>
      <Text style={styles.caption}>{hasLocation ? 'Con ubicación' : 'Sin ubicación'}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { padding: spacing.md, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, gap: spacing.xs },
  title: { fontWeight: '600' },
  caption: { color: colors.muted, fontSize: fontSize.caption },
});
