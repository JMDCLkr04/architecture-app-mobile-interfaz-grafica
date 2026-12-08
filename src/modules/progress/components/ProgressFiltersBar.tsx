import { ScrollView, StyleSheet } from 'react-native';

import { spacing } from '@/lib/theme';
import { DATE_PRESETS } from '@/modules/progress/constants/progress-filters.constants';
import { toDatePreset } from '@/modules/progress/utils/progress-filters';
import { ChipSelect } from '@/shared/components/ChipSelect';
import type { ProgressSummaryCategory } from '@/modules/progress/interfaces/progress-summary.interface';
import type { ProgressFilterSelection } from '@/modules/progress/utils/progress-filters';
import type { ChipOption } from '@/shared/components/ChipSelect';

interface ProgressFiltersBarProps {
  selection: ProgressFilterSelection;
  categories: ProgressSummaryCategory[];
  authors: ChipOption[];
  onChange: (selection: ProgressFilterSelection) => void;
}

const dateOptions = DATE_PRESETS.filter((preset) => preset.daysBack !== null);

export function ProgressFiltersBar({ selection, categories, authors, onChange }: ProgressFiltersBarProps) {
  const category = categories.find((item) => item.id === selection.categoryId);
  const itemSource = category ? [category] : categories;
  const itemOptions = itemSource.flatMap((group) =>
    group.items.map((item) => ({ value: item.budgetItemId, label: item.description })));

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
      <ChipSelect
        placeholder="Fecha"
        options={dateOptions}
        value={selection.datePreset === 'all' ? undefined : selection.datePreset}
        onChange={(value) => onChange({ ...selection, datePreset: toDatePreset(value) })}
      />
      <ChipSelect
        placeholder="Categoría"
        options={categories.map((item) => ({ value: item.id, label: item.name }))}
        value={selection.categoryId}
        onChange={(categoryId) => onChange({ ...selection, categoryId, budgetItemId: undefined })}
      />
      <ChipSelect
        placeholder="Rubro"
        options={itemOptions}
        value={selection.budgetItemId}
        onChange={(budgetItemId) => onChange({ ...selection, budgetItemId })}
      />
      <ChipSelect
        placeholder="Registrado por"
        options={authors}
        value={selection.recordedById}
        onChange={(recordedById) => onChange({ ...selection, recordedById })}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: { gap: spacing.sm, paddingVertical: spacing.sm },
});
