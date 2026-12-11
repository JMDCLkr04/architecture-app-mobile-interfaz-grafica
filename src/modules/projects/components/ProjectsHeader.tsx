import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { fontSize, hitSlop, radius, spacing, useThemeColors } from '@/lib/theme';
import type { ThemeColors } from '@/lib/theme';

interface ProjectsHeaderProps {
  onNewProject: () => void;
}

export function ProjectsHeader({ onNewProject }: ProjectsHeaderProps) {
  const colors = useThemeColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  return (
    <View style={styles.row}>
      <Text style={styles.title} numberOfLines={1}>
        Mis proyectos
      </Text>
      <View style={styles.actions}>
        <Pressable
          onPress={onNewProject}
          accessibilityRole="button"
          accessibilityLabel="Nueva obra"
          hitSlop={hitSlop}
          style={({ pressed }) => [styles.btnPrimary, pressed && styles.pressed]}
        >
          <Text style={styles.btnPrimaryLabel}>Agregar Proyecto +</Text>
        </Pressable>
      </View>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
  row: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
    gap: spacing.sm,
  },
  title: {
    fontSize: fontSize.title,
    fontWeight: '700',
    flexShrink: 1,
    color: colors.text,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'center',
  },
  btnPrimary: {
    minHeight: 44,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnPrimaryLabel: {
    color: colors.onPrimary,
    fontSize: fontSize.label,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.6,
  },
});
}
