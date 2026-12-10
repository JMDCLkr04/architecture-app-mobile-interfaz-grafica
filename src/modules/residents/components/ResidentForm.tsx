import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { ActivityIndicator, Button, StyleSheet, View } from 'react-native';
import type { TextInputProps } from 'react-native';

import { spacing } from '@/lib/theme';
import { createResidentSchema } from '@/modules/residents/schemas/create-resident.schema';
import { FormTextField } from '@/shared/components/FormTextField';
import type { CreateResidentForm, CreateResidentPayload } from '@/modules/residents/schemas/create-resident.schema';

interface ResidentFormProps {
  isSaving: boolean;
  onSubmit: (payload: CreateResidentPayload) => void;
}

const FIELDS: {
  name: keyof CreateResidentForm;
  label: string;
  inputProps: Pick<TextInputProps, 'keyboardType' | 'autoCapitalize' | 'secureTextEntry'>;
}[] = [
  { name: 'fullName', label: 'Nombre completo', inputProps: { autoCapitalize: 'words' } },
  { name: 'email', label: 'Correo', inputProps: { keyboardType: 'email-address', autoCapitalize: 'none' } },
  { name: 'password', label: 'Contraseña inicial', inputProps: { secureTextEntry: true, autoCapitalize: 'none' } },
];

export function ResidentForm({ isSaving, onSubmit }: ResidentFormProps) {
  const { control, handleSubmit } = useForm<CreateResidentForm, unknown, CreateResidentPayload>({
    resolver: zodResolver(createResidentSchema),
    defaultValues: { fullName: '', email: '', password: '' },
  });

  return (
    <View style={styles.form}>
      {FIELDS.map(({ name, label, inputProps }) => (
        <FormTextField key={name} control={control} name={name} label={label} {...inputProps} />
      ))}
      {isSaving ? <ActivityIndicator /> : <Button title="Crear residente" onPress={() => void handleSubmit(onSubmit)()} />}
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: spacing.md },
});
