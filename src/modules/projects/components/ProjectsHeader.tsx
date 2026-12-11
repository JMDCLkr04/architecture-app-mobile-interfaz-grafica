import { Pressable, StyleSheet, Text, View } from 'react-native';

import { fontSize, hitSlop, radius, spacing, useThemedStyles } from '@/lib/theme';
import type { ThemeColors } from '@/lib/theme';

interface ProjectsHeaderProps {
  onNewProject: () => void;
}

export function ProjectsHeader({ onNewProject }: ProjectsHeaderProps) {
  const styles = useThemedStyles(createStyles);

  return (
    <View style={styles.row}>
      <Text style={styles.title} numberOfLines={1}>
        Proyectos
      </Text>
      <View style={styles.actions}>
        <Pressable
          onPress={onNewProject}
          hitSlop={hitSlop}
          accessibilityRole="button"
          style={({ pressed }) => [styles.btnPrimary, pressed && styles.btnPressed]}
        >
          <Text style={styles.btnPrimaryText}>+ Nuevo</Text>
        </Pressable>
      </View>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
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
      marginLeft: 'auto',
    },
    btnPrimary: {
      minHeight: 44,
      backgroundColor: colors.primary,
      paddingHorizontal: spacing.md,
      borderRadius: radius.sm,
      justifyContent: 'center',
    },
    btnPrimaryText: {
      color: colors.onPrimary,
      fontSize: fontSize.body,
      fontWeight: '600',
    },
    btnPressed: {
      opacity: 0.6,
    },
  });
}
