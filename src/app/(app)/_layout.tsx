import { Stack } from 'expo-router';

import { useDatabaseReady } from '@/lib/db/useDatabaseReady';
import { DatabaseErrorScreen } from '@/shared/components/DatabaseErrorScreen';

export default function AppLayout() {
  const { isReady, error, retry } = useDatabaseReady();

  if (error) return <DatabaseErrorScreen onRetry={retry} />;
  if (!isReady) return null;

  return <Stack screenOptions={{ headerShown: false }} />;
}
