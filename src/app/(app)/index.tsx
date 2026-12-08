import { Redirect } from 'expo-router';

import { useIsArchitect } from '@/lib/session';

export default function AppIndex() {
  return <Redirect href={useIsArchitect() ? '/projects-list' : '/assigned'} />;
}
