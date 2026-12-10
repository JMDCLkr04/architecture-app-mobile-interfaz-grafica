import { StyleSheet, Text, TextInput, View } from 'react-native';
import type { TextInputProps } from 'react-native';

import { colors, fontSize, radius, spacing } from '@/lib/theme';

export type TextFieldProps = Pick<
  TextInputProps,
  'value' | 'onChangeText' | 'onBlur' | 'placeholder' | 'keyboardType' | 'autoCapitalize' | 'multiline' | 'secureTextEntry'
> & {
  label: string;
  error?: string;
};

export function TextField({ label, error, ...inputProps }: TextFieldProps) {
  return (
    <View style={styles.field}>
      <Text>{label}</Text>
      <TextInput {...inputProps} style={[styles.input, error ? styles.inputError : undefined]} />
      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: spacing.xs },
  input: { borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: spacing.md },
  inputError: { borderColor: colors.danger },
  error: { color: colors.danger, fontSize: fontSize.caption },
});
