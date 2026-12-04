import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Button, Text, View } from 'react-native';

import { useSessionStore } from '@/lib/session';
import { ProjectListContent } from '@/modules/projects/components/ProjectListContent';
import { StatusTabs } from '@/modules/projects/components/StatusTab';
import { useProjects } from '@/modules/projects/hooks/queries/useProjects';
import type { ProjectStatus } from '@/modules/projects/interfaces/project.interface';

export function ProjectsListScreen() {
  const router = useRouter();
  const logout = useSessionStore((s) => s.logout);
  const [status, setStatus] = useState<ProjectStatus>('in_progress');
  const projects = useProjects(status);

  return (
    <View style={{ flex: 1, padding: 16, paddingTop: 60 }}>
      <Text style={{ fontSize: 24, fontWeight: '600' }}>Mis proyectos</Text>
      <Button title="Nuevo proyecto" onPress={() => router.push('/projects/new')} />
      <Button title="Cerrar sesión" onPress={logout} />

      <StatusTabs value={status} onChange={setStatus} />

      <ProjectListContent
        {...projects}
        status={status}
        onOpenProject={(id) => router.push(`/projects/${id}`)}
      />
    </View>
  );
}
