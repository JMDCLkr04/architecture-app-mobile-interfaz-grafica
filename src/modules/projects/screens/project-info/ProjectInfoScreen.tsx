import { useLocalSearchParams, useRouter } from 'expo-router';
import { ActivityIndicator, Alert, Button, ScrollView, StyleSheet, Text } from 'react-native';

import { colors, fontSize, spacing } from '@/lib/theme';
import { useDeleteBudget } from '@/modules/budget/hooks/mutations/useDeleteBudget';
import { ProjectContractDetails } from '@/modules/projects/components/ProjectContractDetails';
import { ResidentSection } from '@/modules/projects/components/ResidentSection';
import { useProjectResident } from '@/modules/projects/hooks/mutations/useProjectResident';
import { useProjectDetail } from '@/modules/projects/hooks/queries/useProjectDetail';
import { useResidents } from '@/modules/residents/hooks/queries/useResidents';
import { toResidentOptions } from '@/modules/residents/utils/resident-options';
import { ErrorState } from '@/shared/components/ErrorState';

export function ProjectInfoScreen() {
  const router = useRouter();
  const { projectId } = useLocalSearchParams<{ projectId: string }>();
  const { data: project, isLoading, error, refetch } = useProjectDetail(projectId);
  const { mutate: deleteBudget, isPending: isDeleting } = useDeleteBudget(projectId);
  const resident = useProjectResident(projectId);
  const { data: residentOptions = [] } = useResidents(toResidentOptions);

  if (isLoading) return <ActivityIndicator style={styles.loader} />;

  if (!project) {
    return (
      <ErrorState
        message={error?.message ?? 'No se pudo cargar la obra.'}
        onRetry={() => void refetch()}
        onBack={() => router.back()}
      />
    );
  }

  const confirmDelete = () =>
    Alert.alert('Eliminar presupuesto', 'Se borrarán todas las categorías y rubros de esta obra. ¿Continuar?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Eliminar', style: 'destructive', onPress: () => deleteBudget() },
    ]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{project.name}</Text>
      <ProjectContractDetails project={project} />
      <ResidentSection
        resident={project.resident}
        residentOptions={residentOptions}
        isSaving={resident.isSaving}
        onAssign={resident.assign}
        onRemove={resident.remove}
      />
      {project.budget.hasBudget && (isDeleting
        ? <ActivityIndicator />
        : <Button title="Eliminar presupuesto" color={colors.danger} onPress={confirmDelete} />)}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  loader: { flex: 1 },
  container: { padding: spacing.lg, paddingTop: spacing.screenTop, gap: spacing.lg },
  title: { fontSize: fontSize.title, fontWeight: '600' },
});
