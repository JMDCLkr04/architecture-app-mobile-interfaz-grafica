import { StyleSheet, Text, View } from 'react-native';

import { formatMoney, formatPercent, formatQuantity } from '@/lib/format';
import { colors, fontSize, radius, spacing } from '@/lib/theme';
import type { OverBudgetItem } from '@/modules/progress/interfaces/financial-summary.interface';

interface OverBudgetItemRowProps {
  item: OverBudgetItem;
}

export function OverBudgetItemRow({ item }: OverBudgetItemRowProps) {
  return (
    <View style={styles.row}>
      <View style={styles.titleRow}>
        <Text style={styles.name}>{item.description}</Text>
        <Text style={styles.percent}>{formatPercent(item.progressPercent)}</Text>
      </View>
      <Text style={styles.text}>
        {formatQuantity(item.executedQuantity)} de {formatQuantity(item.plannedQuantity)} {item.unit} · excedente{' '}
        {formatMoney(item.extraAmount)}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { padding: spacing.sm, gap: spacing.xs, borderRadius: radius.sm, backgroundColor: colors.errorBackground },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', gap: spacing.sm },
  name: { flex: 1, fontWeight: '600', color: colors.errorText },
  percent: { fontWeight: '700', color: colors.danger },
  text: { color: colors.errorText, fontSize: fontSize.caption },
});
