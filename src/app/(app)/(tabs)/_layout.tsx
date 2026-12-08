import { Tabs } from 'expo-router';

import { useIsArchitect } from '@/lib/session';

// Cada rol ve solo sus pestañas: href null oculta la que no le corresponde.
export default function TabsLayout() {
  const isArchitect = useIsArchitect();

  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="projects-list" options={{ title: 'Obras', href: isArchitect ? undefined : null }} />
      <Tabs.Screen name="assigned" options={{ title: 'Mi obra', href: isArchitect ? null : undefined }} />
      <Tabs.Screen name="residents" options={{ title: 'Residentes', href: isArchitect ? undefined : null }} />
      <Tabs.Screen name="profile" options={{ title: 'Perfil' }} />
    </Tabs>
  );
}
