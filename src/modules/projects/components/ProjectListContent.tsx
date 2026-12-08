import { FlatList, StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, spacing } from '@/lib/theme';
import { ProjectCard } from '@/modules/projects/components/ProjectCard';
import { ProjectListState } from '@/modules/projects/components/ProjectListState';
import { ProjectSyncNotice } from '@/modules/projects/components/ProjectSyncNotice';
import type { ProjectListView } from '@/modules/projects/interfaces/project-list.interface';
import type { ProjectOverviewIndex } from '@/modules/projects/interfaces/project-overview.interface';
import type { ProjectStatus } from '@/modules/projects/interfaces/project.interface';

interface ProjectListContentProps {
  view: ProjectListView;
  status: ProjectStatus;
  overviews?: ProjectOverviewIndex;
  onRefresh: () => void;
  onOpenProject: (id: string) => void;
}

const emptyMessages: Record<ProjectStatus, string> = {
  in_progress: 'No tienes obras en progreso.',
  completed: 'Aún no hay obras finalizadas.',
};

export function ProjectListContent({ view, status, overviews, onRefresh, onOpenProject }: ProjectListContentProps) {
  const { data, isLoading, isRefreshing, isRefreshPaused, readError, syncError, lastSyncedAt } = view;

  if (isLoading) return <ProjectListState kind="loading" />;
  if (!data) {
    const error = readError ?? syncError;
    if (error) return <ProjectListState kind="error" message={error.message} onRetry={onRefresh} />;
    if (isRefreshPaused) return <ProjectListState kind="offline" />;
    return <ProjectListState kind="not-downloaded" onRetry={onRefresh} />;
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(project) => project.id}
      contentContainerStyle={styles.list}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListHeaderComponent={
        <ProjectSyncNotice
          lastSyncedAt={lastSyncedAt}
          isRefreshPaused={isRefreshPaused}
          readError={readError}
          syncError={syncError}
        />
      }
      ListEmptyComponent={<Text style={styles.empty}>{emptyMessages[status]}</Text>}
      refreshing={isRefreshing}
      onRefresh={onRefresh}
      renderItem={({ item }) => <ProjectCard item={item} overview={overviews?.[item.id]} onPress={onOpenProject} />}
    />
  );
}


const styles = StyleSheet.create({
  list: { paddingBottom: spacing.lg },
  separator: { height: spacing.sm },
  empty: { color: colors.muted, textAlign: 'center', marginTop: spacing.xxl, fontSize: fontSize.body },
});
