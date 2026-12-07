import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { Button, StyleSheet, View } from 'react-native';

import { spacing } from '@/lib/theme';
import { progressFiltersSchema } from '@/modules/progress/schemas/progress-filters.schema';
import { TextField } from '@/shared/components/TextField';
import type { ProgressEntryFilters } from '@/modules/progress/interfaces/progress-entry.interface';
import type { ProgressFiltersInput } from '@/modules/progress/schemas/progress-filters.schema';

interface ProgressFiltersProps {
  onApply: (filters: ProgressEntryFilters) => void;
}

const FIELDS = [
  { name: 'from', label: 'Desde' },
  { name: 'to', label: 'Hasta' },
] as const;

export function ProgressFilters({ onApply }: ProgressFiltersProps) {
  const { control, handleSubmit } = useForm<ProgressFiltersInput, unknown, ProgressEntryFilters>({
    resolver: zodResolver(progressFiltersSchema),
    defaultValues: { from: '', to: '' },
  });

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {FIELDS.map(({ name, label }) => (
          <View key={name} style={styles.field}>
            <Controller
              control={control}
              name={name}
              render={({ field, fieldState }) => (
                <TextField
                  label={label}
                  value={field.value}
                  onChangeText={field.onChange}
                  onBlur={field.onBlur}
                  placeholder="AAAA-MM-DD"
                  autoCapitalize="none"
                  error={fieldState.error?.message}
                />
              )}
            />
          </View>
        ))}
      </View>
      <Button title="Filtrar" onPress={() => void handleSubmit(onApply)()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.sm },
  row: { flexDirection: 'row', gap: spacing.sm },
  field: { flex: 1 },
});
