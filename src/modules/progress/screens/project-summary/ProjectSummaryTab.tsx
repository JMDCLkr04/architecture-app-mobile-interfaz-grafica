import { ActivityIndicator, RefreshControl, ScrollView, StyleSheet, Text } from 'react-native';

import { colors, spacing } from '@/lib/theme';
import { CategoryAmountRow } from '@/modules/progress/components/CategoryAmountRow';
import { ExecutionCurve } from '@/modules/progress/components/ExecutionCurve';
import { FinancialOverview } from '@/modules/progress/components/FinancialOverview';
import { OverBudgetItemRow } from '@/modules/progress/components/OverBudgetItemRow';
import { SummarySection } from '@/modules/progress/components/SummarySection';
import { useFinancialSummary } from '@/modules/progress/hooks/queries/useFinancialSummary';
import { ErrorState } from '@/shared/components/ErrorState';

interface ProjectSummaryTabProps {
  projectId: string;
}

export function ProjectSummaryTab({ projectId }: ProjectSummaryTabProps) {
  const { data: summary, isLoading, isRefetching, error, refetch } = useFinancialSummary(projectId);

  if (isLoading) return <ActivityIndicator style={styles.loader} />;
  if (!summary) {
    return <ErrorState message={error?.message ?? 'No se pudo cargar el resumen.'} onRetry={() => void refetch()} />;
  }

  return (
    <ScrollView
      contentContainerStyle={styles.content}
      refreshControl={<RefreshControl refreshing={isRefetching} onRefresh={() => void refetch()} />}
    >
      {error && <Text style={styles.caption}>No se pudo actualizar. Se muestran los últimos datos.</Text>}
      <SummarySection title="Ejecución económica">
        <FinancialOverview
          budgetedAmount={summary.budgetedAmount}
          executedAmount={summary.executedAmount}
          executedPercent={summary.executedPercent}
        />
      </SummarySection>
      <SummarySection title="Curva de ejecución">
        <ExecutionCurve points={summary.timeline} budgetedAmount={summary.budgetedAmount} />
      </SummarySection>
      <SummarySection title="Por categoría">
        {summary.categories.map((category) => <CategoryAmountRow key={category.id} category={category} />)}
      </SummarySection>
      <SummarySection title="Rubros excedidos">
        {summary.overBudgetItems.length === 0
          ? <Text style={styles.caption}>Ningún rubro supera lo presupuestado.</Text>
          : summary.overBudgetItems.map((item) => <OverBudgetItemRow key={item.budgetItemId} item={item} />)}
      </SummarySection>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  loader: { flex: 1 },
  content: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxxl * 2 },
  caption: { color: colors.muted },
});
