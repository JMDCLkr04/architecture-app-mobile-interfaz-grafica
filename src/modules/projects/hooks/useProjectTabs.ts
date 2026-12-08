import { useSessionStore } from '@/lib/session';
import { PROJECT_TABS } from '@/modules/projects/constants/project-tabs.constants';

export function useProjectTabs() {
  const roles = useSessionStore((state) => state.roles);

  return PROJECT_TABS.filter((tab) => tab.roles.some((role) => roles.includes(role)));
}
