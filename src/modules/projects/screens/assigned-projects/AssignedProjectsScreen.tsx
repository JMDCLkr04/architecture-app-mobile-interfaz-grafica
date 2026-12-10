import { useRouter } from 'expo-router';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { fontSize, spacing } from '@/lib/theme';
import { AssignedProjectList } from '@/modules/projects/components/AssignedProjectList';
import { useAssignedProjects } from '@/modules/projects/hooks/queries/useAssignedProjects';
import { usePreloadProjectsOffline } from '@/modules/progress/hooks/usePreloadProjectsOffline';
import { LoadErrorState } from '@/shared/components/LoadErrorState';
import { SavedDataNotice } from '@/shared/components/SavedDataNotice';

export function AssignedProjectsScreen() {
  const router = useRouter();
  const { data: projects, isLoading, isRefetching, error, refetch } = useAssignedProjects();
  usePreloadProjectsOffline(projects);

  if (isLoading) return <ActivityIndicator style={styles.loader} />;

  if (!projects) {
    return (
      <LoadErrorState message={error?.message ?? 'No se pudieron cargar tus obras.'} onRetry={() => void refetch()} />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Obras asignadas</Text>
      <SavedDataNotice error={error} />
      <AssignedProjectList
        projects={projects}
        isRefreshing={isRefetching}
        onRefresh={() => void refetch()}
        onOpenProject={(id) => router.push(`/projects/${id}`)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  loader: { flex: 1 },
  container: { flex: 1, padding: spacing.lg, paddingTop: spacing.screenTop },
  title: { fontSize: fontSize.title, fontWeight: '600' },
});
