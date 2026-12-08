import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { Controller, useForm } from 'react-hook-form';
import { ActivityIndicator, Button, ScrollView, StyleSheet, Text } from 'react-native';
import type { TextInputProps } from 'react-native';

import { notifyLocal } from '@/lib/notifications';
import { colors, fontSize, spacing } from '@/lib/theme';
import { useCreateProject } from '@/modules/projects/hooks/mutations/useCreateProject';
import { createProjectSchema } from '@/modules/projects/schemas/create-project.schema';
import { TextField } from '@/shared/components/TextField';
import type { CreateProjectPayload } from '@/modules/projects/interfaces/create-project-payload.interface';
import type { CreateProjectForm } from '@/modules/projects/schemas/create-project.schema';

const FIELDS: {
  name: keyof CreateProjectForm;
  label: string;
  inputProps?: Pick<TextInputProps, 'placeholder' | 'keyboardType' | 'autoCapitalize'>;
}[] = [
  { name: 'name', label: 'Nombre de obra' },
  { name: 'location', label: 'Ubicación' },
  { name: 'client', label: 'Contratante' },
  {
    name: 'startDate',
    label: 'Fecha de inicio',
    inputProps: { placeholder: 'AAAA-MM-DD (ej. 2027-01-15)', autoCapitalize: 'none' },
  },
  { name: 'durationDays', label: 'Plazo en días', inputProps: { keyboardType: 'number-pad' } },
  { name: 'totalBudget', label: 'Presupuesto total (USD)', inputProps: { keyboardType: 'decimal-pad' } },
];

const EMPTY_FORM: CreateProjectForm = {
  name: '',
  location: '',
  client: '',
  startDate: '',
  durationDays: '',
  totalBudget: '',
};

export function NewProjectScreen() {
  const router = useRouter();
  const { mutate, isPending, error } = useCreateProject();
  const { control, handleSubmit } = useForm<CreateProjectForm, unknown, CreateProjectPayload>({
    resolver: zodResolver(createProjectSchema),
    defaultValues: EMPTY_FORM,
  });

  const create = (payload: CreateProjectPayload) =>
    mutate(payload, {
      onSuccess: (res) => {
        void notifyLocal('Obra creada', `Se registró «${payload.name}» correctamente.`);
        router.replace(`/projects/${res.data.id}`);
      },
    });

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Nuevo proyecto</Text>
      {FIELDS.map(({ name, label, inputProps }) => (
        <Controller
          key={name}
          control={control}
          name={name}
          render={({ field, fieldState }) => (
            <TextField
              autoCapitalize="sentences"
              {...inputProps}
              label={label}
              value={field.value}
              onChangeText={field.onChange}
              onBlur={field.onBlur}
              error={fieldState.error?.message}
            />
          )}
        />
      ))}
      {error && <Text style={styles.error}>{error.message}</Text>}
      {isPending ? (
        <ActivityIndicator />
      ) : (
        <>
          <Button title="Crear proyecto" onPress={() => void handleSubmit(create)()} />
          <Button title="Cancelar" color={colors.muted} onPress={() => router.back()} />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingTop: spacing.screenTop, gap: spacing.md },
  title: { fontSize: fontSize.title, fontWeight: '600' },
  error: { color: colors.danger },
});
