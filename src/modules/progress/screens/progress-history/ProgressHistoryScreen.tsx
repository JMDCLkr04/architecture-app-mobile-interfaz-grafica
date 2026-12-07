import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, spacing } from '@/lib/theme';
import { ProgressEntryCard } from '@/modules/progress/components/ProgressEntryCard';
import { ProgressFilters } from '@/modules/progress/components/ProgressFilters';
import { useProgressEntries } from '@/modules/progress/hooks/queries/useProgressEntries';
import { ErrorState } from '@/shared/components/ErrorState';
import type { ProgressEntryFilters } from '@/modules/progress/interfaces/progress-entry.interface';

export function ProgressHistoryScreen() {
  const router = useRouter();
  const { projectId } = useLocalSearchParams<{ projectId: string }>();
  const [filters, setFilters] = useState<ProgressEntryFilters>({});
  const entries = useProgressEntries(projectId, filters);

  if (entries.isLoading) return <ActivityIndicator style={styles.loader} />;

  if (!entries.data) {
    return (
      <ErrorState
        message={entries.error?.message ?? 'No se pudo cargar el historial de avances.'}
        onRetry={() => void entries.refetch()}
        onBack={() => router.back()}
      />
    );
  }

  const loadMore = () => {
    if (entries.hasNextPage && !entries.isFetchingNextPage) void entries.fetchNextPage();
  };

  return (
    <FlatList
      contentContainerStyle={styles.container}
      data={entries.data}
      keyExtractor={(entry) => entry.id}
      refreshing={entries.isRefetching && !entries.isFetchingNextPage}
      onRefresh={() => void entries.refetch()}
      onEndReached={loadMore}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.title}>Historial de avances</Text>
          <ProgressFilters onApply={setFilters} />
          {entries.error && <Text style={styles.caption}>{entries.error.message}</Text>}
        </View>
      }
      ListEmptyComponent={<Text style={styles.caption}>No hay avances registrados en este rango.</Text>}
      ListFooterComponent={entries.isFetchingNextPage ? <ActivityIndicator /> : undefined}
      renderItem={({ item }) => (
        <ProgressEntryCard
          entry={item}
          onPress={(entryId) => router.push(`/projects/${projectId}/progress/${entryId}`)}
        />
      )}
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
