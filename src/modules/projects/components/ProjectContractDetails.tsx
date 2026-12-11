import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { formatMoney } from '@/lib/format';
import { fontSize, radius, spacing, useThemeColors } from '@/lib/theme';
import type { ThemeColors } from '@/lib/theme';
import { budgetDiffersFromContract } from '@/modules/projects/utils/budget-mismatch';
import type { ProjectDetail } from '@/modules/projects/interfaces/project-detail.interface';

interface ProjectContractDetailsProps {
  project: ProjectDetail;
}

export function ProjectContractDetails({ project }: ProjectContractDetailsProps) {
  const colors = useThemeColors();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const { budget } = project;

  return (
    <View style={styles.section}>
      <Text style={styles.title}>Contrato</Text>
      <Text>Contratante: {project.client}</Text>
      <Text>Inicio: {project.startDate} · Plazo: {project.durationDays} días</Text>
      <Text>Fin estimado: {project.estimatedEndDate}</Text>
      <Text>Monto contratado: {formatMoney(project.totalBudget)}</Text>
      {budget.hasBudget && <Text>Presupuesto cargado: {formatMoney(budget.total)}</Text>}
      {budgetDiffersFromContract(project) && (
        <View style={styles.warning}>
          <Text style={styles.warningText}>
            El total del presupuesto ({formatMoney(budget.total)}) no coincide con el monto
            contratado ({formatMoney(project.totalBudget)}).
          </Text>
        </View>
      )}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
  section: { gap: spacing.sm },
  title: { fontSize: fontSize.section, fontWeight: '600' , color: colors.text},
  warning: { backgroundColor: colors.warningBackground, padding: spacing.md, borderRadius: radius.md },
  warningText: { color: colors.warningText },
});
}
