import { Tabs } from 'expo-router';

import { useSessionStore } from '@/lib/session';
import { TabIcon } from '@/shared/components/TabIcon';

// Cada rol ve solo sus pestañas: href null oculta la que no le corresponde.
export default function TabsLayout() {
  const isArchitect = useSessionStore((state) => state.session?.roles.includes('architect') ?? false);

  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="projects-list"
        options={{
          title: 'Obras',
          href: isArchitect ? undefined : null,
          tabBarIcon: ({ color, size }) => (
            <TabIcon name={{ ios: 'building.2', android: 'apartment', web: 'apartment' }} color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="assigned"
        options={{
          title: 'Mis obras',
          href: isArchitect ? null : undefined,
          tabBarIcon: ({ color, size }) => (
            <TabIcon name={{ ios: 'hammer', android: 'construction', web: 'construction' }} color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="residents"
        options={{
          title: 'Residentes',
          href: isArchitect ? undefined : null,
          tabBarIcon: ({ color, size }) => (
            <TabIcon name={{ ios: 'person.2', android: 'groups', web: 'groups' }} color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Perfil',
          tabBarIcon: ({ color, size }) => (
            <TabIcon name={{ ios: 'person.crop.circle', android: 'person', web: 'person' }} color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
