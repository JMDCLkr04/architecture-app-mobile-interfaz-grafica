import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { useIsOnline } from '@/lib/query/useIsOnline';
import { useSessionStore } from '@/lib/session';
import { colors, spacing } from '@/lib/theme';
import { useProgressSummary } from '@/modules/progress/hooks/queries/useProgressSummary';
import { ProjectProgressTab } from '@/modules/progress/screens/project-progress/ProjectProgressTab';
import { ProjectSummaryTab } from '@/modules/progress/screens/project-summary/ProjectSummaryTab';
import { ProjectHeader } from '@/modules/projects/components/ProjectHeader';
import { ProjectTabs } from '@/modules/projects/components/ProjectTabs';
import { useProjectTabs } from '@/modules/projects/hooks/useProjectTabs';
import { ProjectBudgetTab } from '@/modules/projects/screens/project/ProjectBudgetTab';
import { LoadErrorState } from '@/shared/components/LoadErrorState';
import { Fab } from '@/shared/components/Fab';
import { OfflineNotice } from '@/shared/components/OfflineNotice';
import type { ProjectTabKey } from '@/modules/projects/constants/project-tabs.constants';

export function ProjectScreen() {
  const router = useRouter();
  const { projectId } = useLocalSearchParams<{ projectId: string }>();
  const isArchitect = useSessionStore((state) => state.session?.roles.includes('architect') ?? false);
  const tabs = useProjectTabs();
  const isOnline = useIsOnline();
  const [activeTab, setActiveTab] = useState<ProjectTabKey>('budget');
  const { data: summary, isLoading, isRefetching, error, refetch } = useProgressSummary(projectId);

  if (isLoading) return <ActivityIndicator style={styles.loader} />;

  if (!summary) {
    return (
      <LoadErrorState
        message={error?.message ?? 'No se pudo cargar la obra.'}
        onRetry={() => void refetch()}
        onBack={() => router.back()}
      />
    );
  }

  return (
    <View style={styles.screen}>
      <View style={styles.fixed}>
        <ProjectHeader
          name={summary.project.name}
          location={summary.project.location}
          onBack={() => router.back()}
          onOpenInfo={isArchitect ? () => router.push(`/projects/${projectId}/info`) : undefined}
        />
        <ProjectTabs tabs={tabs} activeKey={activeTab} onChange={setActiveTab} />
        {!isOnline && <OfflineNotice />}
        {isOnline && error && <Text style={styles.caption}>No se pudo actualizar. Se muestran los últimos datos.</Text>}
      </View>
      {activeTab === 'budget' && (
        <ProjectBudgetTab
          projectId={projectId}
          categories={summary.categories}
          isRefreshing={isRefetching}
          onRefresh={() => void refetch()}
        />
      )}
      {activeTab === 'progress' && <ProjectProgressTab projectId={projectId} />}
      {activeTab === 'summary' && <ProjectSummaryTab projectId={projectId} />}
      {summary.categories.length > 0 && (
        <Fab label="+ Avance" onPress={() => router.push(`/projects/${projectId}/progress/new`)} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  loader: { flex: 1 },
  screen: { flex: 1 },
  fixed: { paddingTop: spacing.screenTop, paddingHorizontal: spacing.lg, gap: spacing.xs },
  caption: { color: colors.muted },
});
