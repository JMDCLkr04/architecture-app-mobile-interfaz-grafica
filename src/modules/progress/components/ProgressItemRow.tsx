import { Pressable, StyleSheet, Text, View } from 'react-native';

import { formatPercent, formatQuantity } from '@/lib/format';
import { colors, fontSize, radius, spacing } from '@/lib/theme';
import { ProgressBar } from '@/modules/progress/components/ProgressBar';
import type { ProgressSummaryItem } from '@/modules/progress/interfaces/progress-summary.interface';

interface ProgressItemRowProps {
  item: ProgressSummaryItem;
  onPress: (budgetItemId: string) => void;
}

export function ProgressItemRow({ item, onPress }: ProgressItemRowProps) {
  const isOver = item.remainingQuantity < 0;

  return (
    <Pressable
      onPress={() => onPress(item.budgetItemId)}
      accessibilityRole="button"
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <Text style={styles.title}>
        {item.code ? `${item.code} · ` : ''}
        {item.description}
      </Text>
      <ProgressBar percent={item.progressPercent} />
      <View style={styles.figures}>
        <Text style={styles.caption}>
          {formatQuantity(item.executedQuantity)} / {formatQuantity(item.plannedQuantity)} {item.unit}
        </Text>
        <Text style={[styles.caption, isOver && styles.over]}>{formatPercent(item.progressPercent)}</Text>
      </View>
      <Text style={[styles.caption, isOver && styles.over]}>
        {isOver
          ? `Excedido en ${formatQuantity(-item.remainingQuantity)} ${item.unit}`
          : `Falta: ${formatQuantity(item.remainingQuantity)} ${item.unit}`}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: { padding: spacing.md, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, gap: spacing.xs },
  pressed: { opacity: 0.75 },
  title: { fontWeight: '600' },
  figures: { flexDirection: 'row', justifyContent: 'space-between' },
  caption: { color: colors.muted, fontSize: fontSize.caption },
  over: { color: colors.danger },
});
