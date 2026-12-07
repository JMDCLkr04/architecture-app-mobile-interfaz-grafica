import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, Button, ScrollView, StyleSheet, Text } from 'react-native';

import { colors, fontSize, spacing } from '@/lib/theme';
import { ProgressForm } from '@/modules/progress/components/ProgressForm';
import { useRegisterProgress } from '@/modules/progress/hooks/mutations/useRegisterProgress';
import { useNewProgressForm } from '@/modules/progress/hooks/useNewProgressForm';
import { useProgressSummary } from '@/modules/progress/hooks/queries/useProgressSummary';
import { ErrorState } from '@/shared/components/ErrorState';
import type { ProgressFormValues } from '@/modules/progress/schemas/progress-form.schema';

export function NewProgressScreen() {
  const router = useRouter();
  const { projectId } = useLocalSearchParams<{ projectId: string }>();
  const { data: summary, isLoading, error, refetch } = useProgressSummary(projectId);
  const defaultValues = useNewProgressForm();
  const { mutate, isPending } = useRegisterProgress(projectId);

  if (isLoading) return <ActivityIndicator style={styles.loader} />;

  if (!summary) {
    return (
      <ErrorState
        message={error?.message ?? 'No se pudieron cargar los rubros de la obra.'}
        onRetry={() => void refetch()}
        onBack={() => router.back()}
      />
    );
  }

  const submit = (values: ProgressFormValues) => mutate(values, { onSuccess: () => router.back() });

  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Registrar avance</Text>
      {summary.items.length === 0 ? (
        <Text style={styles.caption}>La obra aún no tiene presupuesto cargado.</Text>
      ) : (
        <ProgressForm
          items={summary.items}
          defaultValues={defaultValues}
          submitLabel="Registrar avance"
          isSubmitting={isPending}
          onSubmit={submit}
        />
      )}
      <Button title="Cancelar" color={colors.muted} onPress={() => router.back()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  loader: { flex: 1 },
  container: { padding: spacing.lg, paddingTop: spacing.screenTop, gap: spacing.md },
  title: { fontSize: fontSize.title, fontWeight: '600' },
  caption: { color: colors.muted },
});
