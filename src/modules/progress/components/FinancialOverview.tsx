import { StyleSheet, Text, View } from 'react-native';

import { formatMoney, formatPercent } from '@/lib/format';
import { colors, fontSize, spacing } from '@/lib/theme';
import { ProgressBar } from '@/modules/progress/components/ProgressBar';

interface FinancialOverviewProps {
  budgetedAmount: number;
  executedAmount: number;
  executedPercent: number;
}

export function FinancialOverview({ budgetedAmount, executedAmount, executedPercent }: FinancialOverviewProps) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Amount label="Presupuestado" value={formatMoney(budgetedAmount)} />
        <Amount label="Ejecutado" value={formatMoney(executedAmount)} />
      </View>
      <ProgressBar percent={executedPercent} />
      <Text style={styles.caption}>{formatPercent(executedPercent)} del presupuesto ejecutado</Text>
    </View>
  );
}

function Amount({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.amount}>
      <Text style={styles.caption}>{label}</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  row: { flexDirection: 'row', gap: spacing.md },
  amount: { flex: 1, gap: spacing.xs },
  value: { fontSize: fontSize.title, fontWeight: '700' },
  caption: { color: colors.muted, fontSize: fontSize.label },
});
