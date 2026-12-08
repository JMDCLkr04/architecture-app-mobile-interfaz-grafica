import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';

import { useIsArchitect } from '@/lib/session';
import { colors, spacing } from '@/lib/theme';
import { CategoryProgressCard } from '@/modules/progress/components/CategoryProgressCard';
import { useProgressSummary } from '@/modules/progress/hooks/queries/useProgressSummary';
import { EmptyBudget } from '@/modules/projects/components/EmptyBudget';
import { ProjectHeader } from '@/modules/projects/components/ProjectHeader';
import { ProjectTabs } from '@/modules/projects/components/ProjectTabs';
import { useProjectTabs } from '@/modules/projects/hooks/useProjectTabs';
import { ErrorState } from '@/shared/components/ErrorState';
import type { ProjectTabKey } from '@/modules/projects/constants/project-tabs.constants';
import { Fab } from '@/shared/components/Fab';

export function ProjectScreen() {
  const router = useRouter();
  const { projectId } = useLocalSearchParams<{ projectId: string }>();
  const isArchitect = useIsArchitect();
  const tabs = useProjectTabs();
  const [activeTab, setActiveTab] = useState<ProjectTabKey>('budget');
  const { data: summary, isLoading, isRefetching, error, refetch } = useProgressSummary(projectId);

  if (isLoading) return <ActivityIndicator style={styles.loader} />;

  if (!summary) {
    return (
      <ErrorState
        message={error?.message ?? 'No se pudo cargar la obra.'}
        onRetry={() => void refetch()}
        onBack={() => router.back()}
      />
    );
  }

  const hasBudget = summary.categories.length > 0;

  return (
    <View style={styles.screen}>
      <View style={styles.fixed}>
        <ProjectHeader
          name={summary.project.name}
          location={summary.project.location}
          progressPercent={summary.progressPercent}
          onOpenInfo={isArchitect ? () => router.push(`/projects/${projectId}/info`) : undefined}
        />
        <ProjectTabs tabs={tabs} activeKey={activeTab} onChange={setActiveTab} />
      </View>
      <FlatList
        contentContainerStyle={styles.list}
        data={summary.categories}
        keyExtractor={(category) => category.id}
        refreshing={isRefetching}
        onRefresh={() => void refetch()}
        ListHeaderComponent={error ? <Text style={styles.caption}>No se pudo actualizar. Se muestran los últimos datos.</Text> : undefined}
        ListEmptyComponent={
          <EmptyBudget onLoadBudget={isArchitect ? () => router.push(`/projects/${projectId}/budget`) : undefined} />
        }
        renderItem={({ item }) => (
          <CategoryProgressCard
            category={item}
            onOpenItem={(budgetItemId) => router.push(`/projects/${projectId}/items/${budgetItemId}`)}
          />
        )}
      />
      {hasBudget && <Fab label="+ Avance" onPress={() => router.push(`/projects/${projectId}/progress/new`)} />}
    </View>
  );
}

const styles = StyleSheet.create({
  loader: { flex: 1 },
  screen: { flex: 1 },
  fixed: { paddingTop: spacing.screenTop, paddingHorizontal: spacing.lg },
  list: { padding: spacing.lg, gap: spacing.sm, paddingBottom: spacing.xxxl * 2 },
  caption: { color: colors.muted },
});
