import { Redirect } from 'expo-router';

import { useSessionStore } from '@/lib/session';

export default function AppIndex() {
  return <Redirect href={useSessionStore((state) => state.session?.roles.includes('architect') ?? false) ? '/projects-list' : '/assigned'} />;
}
