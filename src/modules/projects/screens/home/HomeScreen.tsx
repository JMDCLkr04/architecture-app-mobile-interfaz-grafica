import { useIsArchitect } from '@/lib/session';
import { AssignedProjectsScreen } from '@/modules/projects/screens/assigned-projects/AssignedProjectsScreen';
import { ProjectsListScreen } from '@/modules/projects/screens/projects/ProjectsListScreen';

export function HomeScreen() {
  return useIsArchitect() ? <ProjectsListScreen /> : <AssignedProjectsScreen />;
}
