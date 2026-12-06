import { Slot } from 'expo-router';

import { useDatabaseReady } from '@/lib/db/useDatabaseReady';
import { DatabaseErrorScreen } from '@/shared/components/DatabaseErrorScreen';

export default function ProjectListLayout() {
  const { isReady, error, retry } = useDatabaseReady();

  if (error) return <DatabaseErrorScreen onRetry={retry} />;
  return isReady ? <Slot /> : null;
}
