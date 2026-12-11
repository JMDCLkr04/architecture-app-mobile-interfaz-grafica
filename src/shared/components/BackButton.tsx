import { useMemo } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { fontSize, hitSlop, useThemeColors } from '@/lib/theme';

interface BackButtonProps {
  onPress: () => void;
}

export function BackButton({ onPress }: BackButtonProps) {
  const colors = useThemeColors();
  const styles = useMemo(() => createStyles(colors.primary), [colors]);

  return (
    <Pressable onPress={onPress} hitSlop={hitSlop} accessibilityRole="button" accessibilityLabel="Volver">
      <Text style={styles.icon}>‹</Text>
    </Pressable>
  );
}

function createStyles(color: string) {
  return StyleSheet.create({
    icon: { fontSize: fontSize.title * 1.5, lineHeight: fontSize.title * 1.3, color },
  });
}
