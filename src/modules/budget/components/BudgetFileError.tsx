import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, radius, spacing } from '@/lib/theme';

interface BudgetFileErrorProps {
  error: Error | null;
  onPickAnother: () => void;
  onCancel: () => void;
}

export function BudgetFileError({ error, onPickAnother, onCancel }: BudgetFileErrorProps) {
  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Cargar presupuesto</Text>
      {error && (
        <ScrollView style={styles.errorBox}>
          <Text style={styles.errorText}>{error.message}</Text>
        </ScrollView>
      )}
      <Button title="Elegir otro archivo" onPress={onPickAnother} />
      <Button title="Cancelar" color={colors.muted} onPress={onCancel} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: spacing.lg, paddingTop: spacing.screenTop, gap: spacing.md },
  title: { fontSize: fontSize.title, fontWeight: '600' },
  errorBox: { maxHeight: 220, backgroundColor: colors.errorBackground, padding: spacing.md, borderRadius: radius.md },
  errorText: { color: colors.errorText },
});
