import { useRouter } from 'expo-router';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { useIsOnline } from '@/lib/query/useIsOnline';
import { colors, fontSize, spacing } from '@/lib/theme';
import { AssignedProjectList } from '@/modules/projects/components/AssignedProjectList';
import { useAssignedProjects } from '@/modules/projects/hooks/queries/useAssignedProjects';
import { usePreloadProjectsOffline } from '@/modules/progress/hooks/usePreloadProjectsOffline';
import { LoadErrorState } from '@/shared/components/LoadErrorState';
import { OfflineNotice } from '@/shared/components/OfflineNotice';

export function AssignedProjectsScreen() {
  const router = useRouter();
  const { data: projects, isLoading, isRefetching, error, refetch } = useAssignedProjects();
  usePreloadProjectsOffline(projects);
  const isOnline = useIsOnline();

  if (isLoading) return <ActivityIndicator style={styles.loader} />;

  if (!projects) {
    return (
      <LoadErrorState message={error?.message ?? 'No se pudieron cargar tus obras.'} onRetry={() => void refetch()} />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Obras asignadas</Text>
      {!isOnline && <OfflineNotice />}
      {isOnline && error && <Text style={styles.caption}>No se pudo actualizar. Se muestran los últimos datos.</Text>}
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
  caption: { color: colors.muted },
});
