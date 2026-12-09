import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, spacing } from '@/lib/theme';
import { ResidentForm } from '@/modules/residents/components/ResidentForm';
import { useCreateResident } from '@/modules/residents/hooks/mutations/useCreateResident';
import { BackButton } from '@/shared/components/BackButton';
import type { CreateResidentPayload } from '@/modules/residents/schemas/create-resident.schema';

export function NewResidentScreen() {
  const router = useRouter();
  const { mutate, isPending } = useCreateResident();

  const create = (payload: CreateResidentPayload) => mutate(payload, { onSuccess: () => router.back() });

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <View style={styles.titleRow}>
        <BackButton onPress={() => router.back()} />
        <Text style={styles.title}>Nuevo residente</Text>
      </View>
      <Text style={styles.caption}>
        Comparte el correo y la contraseña con el residente para que ingrese. Luego asígnalo a una obra desde su
        información.
      </Text>
      <ResidentForm isSaving={isPending} onSubmit={create} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingTop: spacing.screenTop, gap: spacing.md },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  title: { flex: 1, fontSize: fontSize.title, fontWeight: '600' },
  caption: { color: colors.muted },
});
