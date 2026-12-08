import { StyleSheet, Text, View } from 'react-native';

import { formatMoney, formatShortDate } from '@/lib/format';
import { colors, fontSize, spacing } from '@/lib/theme';
import type { ExecutionPoint } from '@/modules/progress/interfaces/financial-summary.interface';

interface ExecutionCurveProps {
  points: ExecutionPoint[];
  budgetedAmount: number;
}

const CHART_HEIGHT = 140;
const MAX_VISIBLE_DAYS = 20;
const MIN_BAR_HEIGHT = 2;

// Barras acumuladas por día con View: evita sumar react-native-svg y un build nuevo.
export function ExecutionCurve({ points, budgetedAmount }: ExecutionCurveProps) {
  if (points.length === 0) return <Text style={styles.caption}>Aún no hay avances registrados.</Text>;

  const visible = points.slice(-MAX_VISIBLE_DAYS);
  const last = visible[visible.length - 1];
  const scale = Math.max(budgetedAmount, last.cumulativeAmount);

  return (
    <View style={styles.container}>
      <View style={styles.chart}>
        {visible.map((point) => (
          <View
            key={point.date}
            style={[styles.bar, { height: Math.max(MIN_BAR_HEIGHT, (point.cumulativeAmount / scale) * CHART_HEIGHT) }]}
          />
        ))}
      </View>
      <View style={styles.axis}>
        <Text style={styles.caption}>{formatShortDate(visible[0].date)}</Text>
        <Text style={styles.caption}>{formatShortDate(last.date)}</Text>
      </View>
      <Text style={styles.caption}>
        Acumulado: {formatMoney(last.cumulativeAmount)} · la altura total equivale al presupuesto
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs },
  chart: {
    height: CHART_HEIGHT,
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.xs,
    borderBottomWidth: 1,
    borderColor: colors.border,
  },
  bar: { flex: 1, backgroundColor: colors.primary, borderTopLeftRadius: 2, borderTopRightRadius: 2 },
  axis: { flexDirection: 'row', justifyContent: 'space-between' },
  caption: { color: colors.muted, fontSize: fontSize.caption },
});
