import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { fontSize, spacing } from '@/lib/theme';
import { ResidentForm } from '@/modules/residents/components/ResidentForm';
import { useCreateResident } from '@/modules/residents/hooks/mutations/useCreateResident';
import type { CreateResidentPayload } from '@/modules/residents/schemas/create-resident.schema';
import { BackButton } from '@/shared/components/BackButton';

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
      <ResidentForm isSaving={isPending} onSubmit={create} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingTop: spacing.screenTop, gap: spacing.md },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  title: { flex: 1, fontSize: fontSize.title, fontWeight: '600' },
});
