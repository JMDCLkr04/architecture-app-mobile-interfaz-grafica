import { useRouter } from 'expo-router';
import { ActivityIndicator, Button, StyleSheet, Text, View } from 'react-native';

import { useSessionStore } from '@/lib/session';
import { colors, fontSize, spacing } from '@/lib/theme';
import { AssignedProjectList } from '@/modules/projects/components/AssignedProjectList';
import { useAssignedProjects } from '@/modules/projects/hooks/queries/useAssignedProjects';
import { ErrorState } from '@/shared/components/ErrorState';

export function AssignedProjectsScreen() {
  const router = useRouter();
  const logout = useSessionStore((state) => state.logout);
  const { data: projects, isLoading, isRefetching, error, refetch } = useAssignedProjects();

  if (isLoading) return <ActivityIndicator style={styles.loader} />;

  if (!projects) {
    return (
      <ErrorState message={error?.message ?? 'No se pudieron cargar tus obras.'} onRetry={() => void refetch()} />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Obras asignadas</Text>
      <Button title="Cerrar sesión" onPress={logout} />
      {error && <Text style={styles.caption}>No se pudo actualizar. Se muestran los últimos datos.</Text>}
      <AssignedProjectList
        projects={projects}
        isRefreshing={isRefetching}
        onRefresh={() => void refetch()}
        onOpenProject={(id) => router.push(`/projects/${id}/progress`)}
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
