import { FlatList, StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, spacing } from '@/lib/theme';
import type { ProjectListItem } from '@/modules/projects/interfaces/project-list.interface';
import type { ProjectOverviewIndex } from '@/modules/projects/interfaces/project-overview.interface';
import type { ProjectStatus } from '@/modules/projects/interfaces/project.interface';
import { ProjectCard } from '@/modules/projects/components/ProjectCard';
import { ProjectListState } from '@/modules/projects/components/ProjectListState';
import { ProjectSyncNotice } from '@/modules/projects/components/ProjectSyncNotice';

interface ProjectListContentProps {
  data?: ProjectListItem[];
  overviews?: ProjectOverviewIndex;
  status: ProjectStatus;
  isLoading: boolean;
  isRefreshing: boolean;
  isRefreshPaused: boolean;
  readError: Error | null;
  syncError: Error | null;
  lastSyncedAt: number | null;
  refresh: () => void;
  onOpenProject: (id: string) => void;
}

const emptyMessages: Record<ProjectStatus, string> = {
  in_progress: 'No tienes obras en progreso.',
  completed: 'Aún no hay obras finalizadas.',
};

export function ProjectListContent({
  data,
  overviews,
  status,
  isLoading,
  isRefreshing,
  isRefreshPaused,
  readError,
  syncError,
  lastSyncedAt,
  refresh,
  onOpenProject,
}: ProjectListContentProps) {
  if (isLoading) {
    return <ProjectListState kind="loading" />;
  }

  if (!data) {
    if (readError) {
      return <ProjectListState kind="error" message={readError.message} onRetry={refresh} />;
    }
    if (syncError) {
      return <ProjectListState kind="error" message={syncError.message} onRetry={refresh} />;
    }
    if (isRefreshPaused) {
      return <ProjectListState kind="offline" />;
    }
    return <ProjectListState kind="not-downloaded" onRetry={refresh} />;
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
      onRefresh={refresh}
      renderItem={({ item }) => <ProjectCard item={item} overview={overviews?.[item.id]} onPress={onOpenProject} />}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingBottom: spacing.lg,
  },
  separator: {
    height: spacing.sm,
  },
  empty: {
    color: colors.muted,
    textAlign: 'center',
    marginTop: spacing.xxl,
    fontSize: fontSize.body,
  },
});
