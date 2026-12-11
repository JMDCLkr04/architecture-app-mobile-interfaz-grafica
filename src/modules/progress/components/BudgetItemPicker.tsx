import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { formatItemLabel } from '@/lib/format';
import { fontSize, radius, spacing, useThemeColors } from '@/lib/theme';
import type { ThemeColors } from '@/lib/theme';
import type { RecordableItem } from '@/modules/progress/interfaces/recordable-item.interface';

interface BudgetItemPickerProps {
  items: RecordableItem[];
  value: string;
  onChange: (budgetItemId: string) => void;
  error?: string;
}

const LIST_MAX_HEIGHT = 280;

const itemLabel = (item: RecordableItem): string => `${formatItemLabel(item)} (${item.unit})`;

export function BudgetItemPicker({ items, value, onChange, error }: BudgetItemPickerProps) {
  const colors = useThemeColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const [isOpen, setIsOpen] = useState(false);
  const selected = items.find((item) => item.id === value);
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
            <Pressable key={item.id} onPress={() => choose(item.id)} style={styles.option}>
              <Text>{itemLabel(item)}</Text>
            </Pressable>
          ))}
        </ScrollView>
      )}
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
  field: { gap: spacing.xs },
  box: { borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: spacing.md },
  boxError: { borderColor: colors.danger },
  list: { maxHeight: LIST_MAX_HEIGHT, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md },
  option: { padding: spacing.md, borderBottomWidth: 1, borderBottomColor: colors.border },
  error: { color: colors.danger, fontSize: fontSize.caption },
});
}
