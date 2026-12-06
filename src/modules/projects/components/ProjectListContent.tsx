import { ActivityIndicator, Button, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import type { ProjectListItem } from '@/modules/projects/interfaces/project-list.interface';
import type { ProjectStatus } from '@/modules/projects/interfaces/project.interface';

interface ProjectListContentProps {
  data?: ProjectListItem[];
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

const emptyMessages = {
  in_progress: 'No tienes obras en progreso',
  completed: 'Aún no hay obras finalizadas',
};

export function ProjectListContent({
  data, status, isLoading, isRefreshing, isRefreshPaused, readError, syncError,
  lastSyncedAt, refresh, onOpenProject,
}: ProjectListContentProps) {
  if (isLoading) return <ActivityIndicator />;

  if (!data) {
    const message = readError?.message ?? syncError?.message ?? (isRefreshPaused
      ? 'Conéctate a internet para descargar tus proyectos por primera vez.'
      : 'Aún no se han descargado tus proyectos.');

    return (
      <View style={styles.notice}>
        <Text>{message}</Text>
        {(readError || !isRefreshPaused) && <Button title="Reintentar" onPress={refresh} />}
      </View>
    );
  }

  return (
    <FlatList
      data={data}
      keyExtractor={(project) => project.id}
      ListHeaderComponent={
        <View style={styles.notice}>
          {lastSyncedAt !== null && (
            <Text>Última actualización: {new Date(lastSyncedAt).toLocaleString('es-EC')}</Text>
          )}
          {isRefreshPaused && <Text>Mostrando la lista guardada. Actualización en espera de conexión.</Text>}
          {readError && <Text>No se pudo volver a leer la lista guardada.</Text>}
          {syncError && !isRefreshPaused && (
            <Text>No se pudo actualizar la lista. Se muestran los proyectos guardados.</Text>
          )}
        </View>
      }
      ListEmptyComponent={<Text>{emptyMessages[status]}</Text>}
      refreshing={isRefreshing}
      onRefresh={refresh}
      renderItem={({ item }) => (
        <Pressable onPress={() => onOpenProject(item.id)} style={styles.project}>
          <Text style={styles.name}>{item.name}</Text>
          <Text>{item.location}</Text>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  notice: { gap: 8 },
  project: { padding: 12, borderWidth: 1, borderColor: '#ddd', borderRadius: 8, marginTop: 8 },
  name: { fontWeight: '600' },
});
