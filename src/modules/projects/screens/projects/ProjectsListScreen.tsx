import { useRouter } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { useSessionStore } from '@/lib/session';
import { spacing } from '@/lib/theme';
import { ProjectListContent } from '@/modules/projects/components/ProjectListContent';
import { ProjectsHeader } from '@/modules/projects/components/ProjectsHeader';
import { StatusTabs } from '@/modules/projects/components/StatusTabs';
import { useProjectOverviews } from '@/modules/projects/hooks/queries/useProjectOverviews';
import { useProjects } from '@/modules/projects/hooks/queries/useProjects';
import type { ProjectStatus } from '@/modules/projects/interfaces/project.interface';

export function ProjectsListScreen() {
  const router = useRouter();
  const logout = useSessionStore((s) => s.logout);
  const [status, setStatus] = useState<ProjectStatus>('in_progress');
  const projects = useProjects(status);
  const { data: overviews, refetch: refetchOverviews } = useProjectOverviews();

  const refresh = () => {
    projects.refresh();
    void refetchOverviews();
  };

  return (
    <View style={styles.screen}>
      <ProjectsHeader
        onNewProject={() => router.push('/projects/new')}
        onLogout={logout}
      />

      <StatusTabs value={status} onChange={setStatus} />

      <ProjectListContent
        view={projects}
        onRefresh={refresh}
        overviews={overviews}
        status={status}
        onOpenProject={(id) => router.push(`/projects/${id}`)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    paddingTop: spacing.screenTop,
    paddingHorizontal: spacing.lg,
  },
});
