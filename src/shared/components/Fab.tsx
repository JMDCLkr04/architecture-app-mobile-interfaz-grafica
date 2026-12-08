import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, fontSize, spacing } from '@/lib/theme';

interface FabProps {
  label: string;
  onPress: () => void;
}

const FAB_RADIUS = 28;
const FAB_ELEVATION = 4;

export function Fab({ label, onPress }: FabProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.fab, pressed && styles.pressed]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    right: spacing.lg,
    bottom: spacing.xxl,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: FAB_RADIUS,
    backgroundColor: colors.primary,
    elevation: FAB_ELEVATION,
  },
  pressed: { opacity: 0.8 },
  label: { color: colors.onPrimary, fontSize: fontSize.bodyLg, fontWeight: '600' },
});
