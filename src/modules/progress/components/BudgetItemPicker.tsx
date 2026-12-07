import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, radius, spacing } from '@/lib/theme';
import type { ProgressSummaryItem } from '@/modules/progress/interfaces/progress-summary.interface';

interface BudgetItemPickerProps {
  items: ProgressSummaryItem[];
  value: string;
  onChange: (budgetItemId: string) => void;
  error?: string;
}

const LIST_MAX_HEIGHT = 280;

const itemLabel = (item: ProgressSummaryItem): string =>
  `${item.code ? `${item.code} · ` : ''}${item.description} (${item.unit})`;

export function BudgetItemPicker({ items, value, onChange, error }: BudgetItemPickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const selected = items.find((item) => item.budgetItemId === value);
  const canChoose = items.length > 1 || !selected;

  const choose = (budgetItemId: string) => {
    onChange(budgetItemId);
    setIsOpen(false);
  };

  return (
    <View style={styles.field}>
      <Text>Rubro</Text>
      <Pressable
        disabled={!canChoose}
        onPress={() => setIsOpen((open) => !open)}
        style={[styles.box, error ? styles.boxError : undefined]}
      >
        <Text>{selected ? itemLabel(selected) : 'Selecciona un rubro'}</Text>
      </Pressable>
      {isOpen && (
        <ScrollView style={styles.list} nestedScrollEnabled>
          {items.map((item) => (
            <Pressable key={item.budgetItemId} onPress={() => choose(item.budgetItemId)} style={styles.option}>
              <Text>{itemLabel(item)}</Text>
            </Pressable>
          ))}
        </ScrollView>
      )}
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: spacing.xs },
  box: { borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: spacing.md },
  boxError: { borderColor: colors.danger },
  list: { maxHeight: LIST_MAX_HEIGHT, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md },
  option: { padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  error: { color: colors.danger, fontSize: fontSize.caption },
});
