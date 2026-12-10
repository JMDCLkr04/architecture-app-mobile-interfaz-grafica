import { Controller } from 'react-hook-form';
import type { Control, FieldPath, FieldValues } from 'react-hook-form';

import { TextField } from '@/shared/components/TextField';
import type { TextFieldProps } from '@/shared/components/TextField';

type FormTextFieldProps<TInput extends FieldValues, TOutput> = Omit<
  TextFieldProps,
  'value' | 'onChangeText' | 'onBlur' | 'error'
> & {
  control: Control<TInput, unknown, TOutput>;
  name: FieldPath<TInput>;
};

// Conecta un TextField con react-hook-form: valor, cambios, foco y mensaje de error.
export function FormTextField<TInput extends FieldValues, TOutput>({
  control,
  name,
  ...textFieldProps
}: FormTextFieldProps<TInput, TOutput>) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <TextField
          {...textFieldProps}
          value={field.value}
          onChangeText={field.onChange}
          onBlur={field.onBlur}
          error={fieldState.error?.message}
        />
      )}
    />
  );
}
