import { useLocalSearchParams, useRouter } from 'expo-router';
import { Button, ScrollView, StyleSheet, Text } from 'react-native';

import { spacing } from '@/lib/theme';
import { useProgressEntry } from '@/modules/progress/hooks/queries/useProgressEntry';
import { EditProgressContent } from '@/modules/progress/screens/edit-progress/EditProgressContent';

export function EditProgressScreen() {
  const router = useRouter();
  const { projectId, progressId } = useLocalSearchParams<{ projectId: string; progressId: string }>();
  const { entry, defaultValues } = useProgressEntry(projectId, progressId);

  if (!entry || !defaultValues) {
    return (
      <ScrollView contentContainerStyle={styles.container}>
        <Text>No se encontró el avance. Ábrelo de nuevo desde el historial.</Text>
        <Button title="Volver" onPress={() => router.back()} />
      </ScrollView>
    );
  }

  return <EditProgressContent projectId={projectId} entry={entry} defaultValues={defaultValues} />;
}

const styles = StyleSheet.create({
  container: { padding: spacing.lg, paddingTop: spacing.screenTop, gap: spacing.md },
});
