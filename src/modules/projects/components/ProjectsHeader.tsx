import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, hitSlop, radius, spacing } from '@/lib/theme';

interface Props {
  onNewProject: () => void;
  onLogout: () => void;
}

export function ProjectsHeader({ onNewProject, onLogout }: Props) {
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
          <Text style={styles.btnPrimaryLabel}>+ Nueva obra</Text>
        </Pressable>
        <Pressable
          onPress={onLogout}
          accessibilityRole="button"
          accessibilityLabel="Cerrar sesión"
          hitSlop={hitSlop}
          style={({ pressed }) => [styles.btnGhost, pressed && styles.pressed]}
        >
          <Text style={styles.btnGhostLabel}>Cerrar sesión</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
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
    alignItems: 'center',
  },
  btnPrimaryLabel: {
    color: colors.onPrimary,
    fontSize: fontSize.label,
    fontWeight: '600',
  },
  btnGhost: {
    minHeight: 44,
    paddingHorizontal: spacing.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  btnGhostLabel: {
    color: colors.muted,
    fontSize: fontSize.label,
  },
  pressed: {
    opacity: 0.6,
  },
});
