import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, StyleSheet } from 'react-native';

import { useProgressEntry } from '@/modules/progress/hooks/queries/useProgressEntry';
import { EditProgressContent } from '@/modules/progress/screens/edit-progress/EditProgressContent';
import { LoadErrorState } from '@/shared/components/LoadErrorState';

export function EditProgressScreen() {
  const router = useRouter();
  const { projectId, progressId } = useLocalSearchParams<{ projectId: string; progressId: string }>();
  const { data, isLoading, error, refetch } = useProgressEntry(projectId, progressId);

  if (isLoading) return <ActivityIndicator style={styles.loader} />;

  if (!data) {
    return (
      <LoadErrorState
        message={error?.message ?? 'No se encontró el avance.'}
        onRetry={() => void refetch()}
        onBack={() => router.back()}
      />
    );
  }

  return <EditProgressContent projectId={projectId} entry={data.entry} defaultValues={data.defaultValues} />;
}

const styles = StyleSheet.create({
  loader: { flex: 1 },
});
