import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, fontSize, hitSlop } from '@/lib/theme';

interface BackButtonProps {
  onPress: () => void;
}

export function BackButton({ onPress }: BackButtonProps) {
  return (
    <Pressable onPress={onPress} hitSlop={hitSlop} accessibilityRole="button" accessibilityLabel="Volver">
      <Text style={styles.icon}>‹</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  icon: { fontSize: fontSize.title * 1.5, lineHeight: fontSize.title * 1.3, color: colors.primary },
});
