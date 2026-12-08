import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, fontSize, radius, spacing } from '@/lib/theme';
import type { ProjectListItem } from '@/modules/projects/interfaces/project-list.interface';

interface Props {
  item: ProjectListItem;
  onPress: (id: string) => void;
}

export function ProjectCard({ item, onPress }: Props) {
  return (
    <Pressable
      onPress={() => onPress(item.id)}
      accessibilityRole="button"
      accessibilityLabel={`Abrir obra ${item.name}, ${item.location}`}
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
    >
      <Text style={styles.name}>{item.name}</Text>
      <Text style={styles.location}>{item.location}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  cardPressed: {
    opacity: 0.75,
  },
  name: {
    fontSize: fontSize.bodyLg,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  location: {
    fontSize: fontSize.label,
    color: colors.muted,
  },
});
