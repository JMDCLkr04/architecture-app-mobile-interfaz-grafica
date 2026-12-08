import { StyleSheet, Text, View } from 'react-native';

import { formatPercent, formatQuantity } from '@/lib/format';
import { colors, fontSize, radius, spacing } from '@/lib/theme';
import { ProgressBar } from '@/modules/progress/components/ProgressBar';
import type { ProgressSummaryItem } from '@/modules/progress/interfaces/progress-summary.interface';

interface ItemStatsProps {
  item: ProgressSummaryItem;
}

export function ItemStats({ item }: ItemStatsProps) {
  const isOver = item.remainingQuantity < 0;
  const stats = [
    { label: 'Planificado', value: item.plannedQuantity, isAlert: false },
    { label: 'Ejecutado', value: item.executedQuantity, isAlert: false },
    { label: isOver ? 'Excedido' : 'Falta', value: Math.abs(item.remainingQuantity), isAlert: isOver },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {stats.map(({ label, value, isAlert }) => (
          <View key={label} style={styles.stat}>
            <Text style={styles.caption}>{label}</Text>
            <Text style={[styles.value, isAlert && styles.over]}>{formatQuantity(value)}</Text>
            <Text style={styles.caption}>{item.unit}</Text>
          </View>
        ))}
      </View>
      <ProgressBar percent={item.progressPercent} />
      <Text style={[styles.percent, isOver && styles.over]}>{formatPercent(item.progressPercent)} ejecutado</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm, padding: spacing.md, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md },
  row: { flexDirection: 'row', gap: spacing.sm },
  stat: { flex: 1, alignItems: 'center', gap: spacing.xs },
  value: { fontSize: fontSize.section, fontWeight: '600' },
  caption: { color: colors.muted, fontSize: fontSize.caption },
  percent: { color: colors.muted, textAlign: 'right' },
  over: { color: colors.danger },
});
