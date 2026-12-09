import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, hitSlop, spacing } from '@/lib/theme';

interface ProjectHeaderProps {
  name: string;
  location: string;
  onBack: () => void;
  onOpenInfo?: () => void;
}

export function ProjectHeader({ name, location, onBack, onOpenInfo }: ProjectHeaderProps) {
  return (
    <View style={styles.header}>
      <Pressable onPress={onBack} hitSlop={hitSlop} accessibilityRole="button" accessibilityLabel="Volver">
        <Text style={styles.icon}>‹</Text>
      </Pressable>
      <View style={styles.titles}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.location}>{location}</Text>
      </View>
      {onOpenInfo && (
        <Pressable onPress={onOpenInfo} hitSlop={hitSlop} accessibilityLabel="Información de la obra">
          <Text style={styles.menu}>⋯</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md, paddingBottom: spacing.md },
  icon: { fontSize: fontSize.title * 1.5, lineHeight: fontSize.title * 1.3, color: colors.primary },
  titles: { flex: 1, gap: spacing.xs },
  name: { fontSize: fontSize.title, fontWeight: '600' },
  location: { color: colors.muted },
  menu: { fontSize: fontSize.title, fontWeight: '700', color: colors.muted },
});
