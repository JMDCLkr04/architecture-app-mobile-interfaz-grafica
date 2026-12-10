import { zodResolver } from '@hookform/resolvers/zod';
import type { ReactNode } from 'react';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { ActivityIndicator, Button, StyleSheet, View } from 'react-native';

import { spacing } from '@/lib/theme';
import { BudgetItemPicker } from '@/modules/progress/components/BudgetItemPicker';
import { OverBudgetWarning } from '@/modules/progress/components/OverBudgetWarning';
import { progressFormSchema } from '@/modules/progress/schemas/progress-form.schema';
import { isOverBudget } from '@/modules/progress/utils/is-over-budget';
import { TextField } from '@/shared/components/TextField';
import type { RecordableItem } from '@/modules/progress/interfaces/recordable-item.interface';
import type { ProgressFormInput, ProgressFormValues } from '@/modules/progress/schemas/progress-form.schema';

interface ProgressFormProps {
  items: RecordableItem[];
  defaultValues: ProgressFormInput;
  submitLabel: string;
  isSubmitting: boolean;
  onSubmit: (values: ProgressFormValues) => void;
  children?: ReactNode;
}

export function ProgressForm({
  items, defaultValues, submitLabel, isSubmitting, onSubmit, children,
}: ProgressFormProps) {
  const { control, handleSubmit } = useForm<ProgressFormInput, unknown, ProgressFormValues>({
    resolver: zodResolver(progressFormSchema),
    defaultValues,
  });
  const [budgetItemId, quantityText] = useWatch({ control, name: ['budgetItemId', 'quantity'] });
  const selectedItem = items.find((item) => item.id === budgetItemId);
  const quantity = Number(quantityText);
  const showWarning = Boolean(selectedItem) && quantity > 0
    && isOverBudget(quantity, selectedItem?.remainingQuantity ?? 0);

  return (
    <View style={styles.form}>
      <Controller
        control={control}
        name="budgetItemId"
        render={({ field, fieldState }) => (
          <BudgetItemPicker items={items} value={field.value} onChange={field.onChange} error={fieldState.error?.message} />
        )}
      />
      <Controller
        control={control}
        name="quantity"
        render={({ field, fieldState }) => (
          <TextField
            label={selectedItem ? `Cantidad (${selectedItem.unit})` : 'Cantidad'}
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            keyboardType="decimal-pad"
            error={fieldState.error?.message}
          />
        )}
      />
      {showWarning && selectedItem && (
        <OverBudgetWarning remainingQuantity={selectedItem.remainingQuantity} unit={selectedItem.unit} />
      )}
      <Controller
        control={control}
        name="recordedDate"
        render={({ field, fieldState }) => (
          <TextField
            label="Fecha"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            placeholder="AAAA-MM-DD"
            autoCapitalize="none"
            error={fieldState.error?.message}
          />
        )}
      />
      <Controller
        control={control}
        name="notes"
        render={({ field, fieldState }) => (
          <TextField
            label="Nota (opcional)"
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            multiline
            error={fieldState.error?.message}
          />
        )}
      />
      {children}
      {isSubmitting
        ? <ActivityIndicator />
        : <Button title={submitLabel} onPress={() => void handleSubmit(onSubmit)()} />}
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.md },
});
