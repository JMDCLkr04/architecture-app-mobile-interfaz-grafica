import { Button, StyleSheet, Text, View } from 'react-native';

import { colors, spacing } from '@/lib/theme';

interface EmptyBudgetProps {
  onLoadBudget?: () => void;
}

export function EmptyBudget({ onLoadBudget }: EmptyBudgetProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Esta obra aún no tiene presupuesto cargado.</Text>
      {onLoadBudget && <Button title="Cargar presupuesto" onPress={onLoadBudget} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.md, paddingVertical: spacing.xxl, alignItems: 'center' },
  text: { color: colors.muted, textAlign: 'center' },
});
