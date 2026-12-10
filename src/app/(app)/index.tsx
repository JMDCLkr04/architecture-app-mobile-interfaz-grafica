import { Redirect } from 'expo-router';

import { selectIsArchitect, useSessionStore } from '@/lib/session';

export default function AppIndex() {
  return <Redirect href={useSessionStore(selectIsArchitect) ? '/projects-list' : '/assigned'} />;
}
