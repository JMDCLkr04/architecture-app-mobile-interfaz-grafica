import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, Button, FlatList, StyleSheet, Text, View } from 'react-native';

import { formatPercent } from '@/lib/format';
import { colors, fontSize, spacing } from '@/lib/theme';
import { ProgressItemRow } from '@/modules/progress/components/ProgressItemRow';
import { useOverallProgress } from '@/modules/progress/hooks/queries/useOverallProgress';
import { useProgressSummary } from '@/modules/progress/hooks/queries/useProgressSummary';
import { ErrorState } from '@/shared/components/ErrorState';

export function ProgressSummaryScreen() {
  const router = useRouter();
  const { projectId } = useLocalSearchParams<{ projectId: string }>();
  const { data: summary, isLoading, isRefetching, error, refetch } = useProgressSummary(projectId);
  const { data: overallPercent = 0 } = useOverallProgress(projectId);

  if (isLoading) return <ActivityIndicator style={styles.loader} />;

  if (!summary) {
    return (
      <ErrorState
        message={error?.message ?? 'No se pudo cargar el avance de la obra.'}
        onRetry={() => void refetch()}
        onBack={() => router.back()}
      />
    );
  }

  return (
    <FlatList
      contentContainerStyle={styles.container}
      data={summary.items}
      keyExtractor={(item) => item.budgetItemId}
      refreshing={isRefetching}
      onRefresh={() => void refetch()}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.title}>Avance de obra</Text>
          <Text>Avance general: {formatPercent(overallPercent)}</Text>
          {summary.items.length > 0 && (
            <Button title="Registrar avance" onPress={() => router.push(`/projects/${projectId}/progress/new`)} />
          )}
          <Button title="Historial" onPress={() => router.push(`/projects/${projectId}/progress/history`)} />
          {error && <Text style={styles.caption}>No se pudo actualizar. Se muestran los últimos datos.</Text>}
        </View>
      }
      ListEmptyComponent={<Text style={styles.caption}>La obra aún no tiene presupuesto cargado.</Text>}
      renderItem={({ item }) => <ProgressItemRow item={item} />}
    />
  );
}

const styles = StyleSheet.create({
  loader: { flex: 1 },
  container: { padding: spacing.lg, paddingTop: spacing.screenTop, gap: spacing.sm },
  header: { gap: spacing.sm },
  title: { fontSize: fontSize.title, fontWeight: '600' },
  caption: { color: colors.muted },
});
