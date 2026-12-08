import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { ActivityIndicator, Button, StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, spacing } from '@/lib/theme';
import { assignResidentSchema } from '@/modules/projects/schemas/assign-resident.schema';
import { ChipSelect } from '@/shared/components/ChipSelect';
import { TextField } from '@/shared/components/TextField';
import type { ChipOption } from '@/shared/components/ChipSelect';
import type { ProjectResident } from '@/modules/projects/interfaces/project-detail.interface';
import type { AssignResidentForm, AssignResidentPayload } from '@/modules/projects/schemas/assign-resident.schema';

interface ResidentSectionProps {
  resident: ProjectResident | null;
  residentOptions: ChipOption[];
  isSaving: boolean;
  onAssign: (payload: AssignResidentPayload, onAssigned: () => void) => void;
  onRemove: () => void;
}

export function ResidentSection({ resident, residentOptions, isSaving, onAssign, onRemove }: ResidentSectionProps) {
  const { control, handleSubmit, reset, setValue } = useForm<AssignResidentForm, unknown, AssignResidentPayload>({
    resolver: zodResolver(assignResidentSchema),
    defaultValues: { email: '' },
  });

  const email = useWatch({ control, name: 'email' });
  const pickResident = (value?: string) => setValue('email', value ?? '', { shouldValidate: Boolean(value) });

  const assign = (payload: AssignResidentPayload) => onAssign(payload, () => reset());

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Residente</Text>
      <Text style={styles.caption}>
        {resident ? `${resident.fullName} · ${resident.email}` : 'La obra aún no tiene residente asignado.'}
      </Text>
      {residentOptions.length > 0 && (
        <ChipSelect
          placeholder="Elegir de mis residentes"
          clearLabel="Escribir el correo"
          options={residentOptions}
          value={email}
          onChange={pickResident}
        />
      )}
      <Controller
        control={control}
        name="email"
        render={({ field, fieldState }) => (
          <TextField
            label={resident ? 'Reemplazar por (correo)' : 'Correo del residente'}
            value={field.value}
            onChangeText={field.onChange}
            onBlur={field.onBlur}
            keyboardType="email-address"
            autoCapitalize="none"
            error={fieldState.error?.message}
          />
        )}
      />
      {isSaving ? <ActivityIndicator /> : (
        <>
          <Button title="Asignar residente" onPress={() => void handleSubmit(assign)()} />
          {resident && <Button title="Quitar residente" color={colors.danger} onPress={onRemove} />}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: spacing.sm, marginTop: spacing.lg },
  title: { fontSize: fontSize.section, fontWeight: '600' },
  caption: { color: colors.muted },
});
