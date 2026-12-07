import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { ActivityIndicator, Button, StyleSheet, View } from 'react-native';

import { spacing } from '@/lib/theme';
import { BudgetItemPicker } from '@/modules/progress/components/BudgetItemPicker';
import { OverBudgetWarning } from '@/modules/progress/components/OverBudgetWarning';
import { progressFormSchema } from '@/modules/progress/schemas/progress-form.schema';
import { isOverBudget } from '@/modules/progress/utils/is-over-budget';
import { TextField } from '@/shared/components/TextField';
import type { ProgressSummaryItem } from '@/modules/progress/interfaces/progress-summary.interface';
import type { ProgressFormInput, ProgressFormValues } from '@/modules/progress/schemas/progress-form.schema';

interface ProgressFormProps {
  items: ProgressSummaryItem[];
  defaultValues: ProgressFormInput;
  // Al editar, la cantidad original ya está contada como ejecutada en el resumen.
  previousQuantity?: number;
  submitLabel: string;
  isSubmitting: boolean;
  onSubmit: (values: ProgressFormValues) => void;
}

export function ProgressForm({
  items, defaultValues, previousQuantity = 0, submitLabel, isSubmitting, onSubmit,
}: ProgressFormProps) {
  const { control, handleSubmit } = useForm<ProgressFormInput, unknown, ProgressFormValues>({
    resolver: zodResolver(progressFormSchema),
    defaultValues,
  });
  const [budgetItemId, quantityText] = useWatch({ control, name: ['budgetItemId', 'quantity'] });
  const selectedItem = items.find((item) => item.budgetItemId === budgetItemId);
  const remainingQuantity = (selectedItem?.remainingQuantity ?? 0) + previousQuantity;
  const quantity = Number(quantityText);
  const showWarning = Boolean(selectedItem) && quantity > 0 && isOverBudget(quantity, remainingQuantity);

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
        <OverBudgetWarning remainingQuantity={remainingQuantity} unit={selectedItem.unit} />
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
      {isSubmitting
        ? <ActivityIndicator />
        : <Button title={submitLabel} onPress={() => void handleSubmit(onSubmit)()} />}
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.md },
});
