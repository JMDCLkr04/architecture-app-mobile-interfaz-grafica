import { FlatList, Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, spacing } from '@/lib/theme';
import type { ProjectListItem } from '@/modules/projects/interfaces/project-list.interface';

interface AssignedProjectListProps {
  projects: ProjectListItem[];
  isRefreshing: boolean;
  onRefresh: () => void;
  onOpenProject: (id: string) => void;
}

export function AssignedProjectList({ projects, isRefreshing, onRefresh, onOpenProject }: AssignedProjectListProps) {
  return (
    <FlatList
      data={projects}
      keyExtractor={(project) => project.id}
      refreshing={isRefreshing}
      onRefresh={onRefresh}
      ListEmptyComponent={<Text style={styles.caption}>Aún no tienes obras asignadas.</Text>}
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
  project: { padding: spacing.md, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, marginTop: spacing.sm },
  name: { fontWeight: '600' },
  caption: { color: colors.muted },
});
