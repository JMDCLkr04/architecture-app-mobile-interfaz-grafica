import { Button, StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, spacing } from '@/lib/theme';

interface EmptyBudgetProps {
  onLoadBudget?: () => void;
}

export function EmptyBudget({ onLoadBudget }: EmptyBudgetProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Esta obra aún no tiene presupuesto cargado.</Text>
      {onLoadBudget && (
        <>
          <Button title="Cargar presupuesto" onPress={onLoadBudget} />
          <Text style={styles.hint}>
            Elige un .xlsx con la hoja PRESUPUESTO y las columnas CATEGORIA, CODIGO, DESCRIPCION, UNIDAD,
            CANTIDAD y PRECIO_UNITARIO.
          </Text>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.md, paddingVertical: spacing.xxl, alignItems: 'center' },
  text: { color: colors.muted, textAlign: 'center' },
  hint: { color: colors.muted, fontSize: fontSize.caption, textAlign: 'center' },
});
