import { useRouter } from 'expo-router';
import { FlatList, StyleSheet } from 'react-native';

import { useSessionStore } from '@/lib/session';
import { spacing } from '@/lib/theme';
import { usePickBudgetFile } from '@/modules/budget/hooks/usePickBudgetFile';
import { CategoryProgressCard } from '@/modules/progress/components/CategoryProgressCard';
import { EmptyBudget } from '@/modules/projects/components/EmptyBudget';
import type { ProgressSummaryCategory } from '@/modules/progress/interfaces/progress-summary.interface';

interface ProjectBudgetTabProps {
  projectId: string;
  categories: ProgressSummaryCategory[];
  isRefreshing: boolean;
  onRefresh: () => void;
}

export function ProjectBudgetTab({ projectId, categories, isRefreshing, onRefresh }: ProjectBudgetTabProps) {
  const router = useRouter();
  const isArchitect = useSessionStore((state) => state.session?.roles.includes('architect') ?? false);
  const pickBudgetFile = usePickBudgetFile();

  const loadBudget = async () => {
    const file = await pickBudgetFile();
    if (file) router.push({ pathname: '/projects/[projectId]/budget', params: { projectId, ...file } });
  };

  return (
    <FlatList
      contentContainerStyle={styles.list}
      data={categories}
      keyExtractor={(category) => category.id}
      refreshing={isRefreshing}
      onRefresh={onRefresh}
      ListEmptyComponent={
        <EmptyBudget onLoadBudget={isArchitect ? () => void loadBudget() : undefined} />
      }
      renderItem={({ item }) => (
        <CategoryProgressCard
          category={item}
          onOpenItem={(budgetItemId) => router.push(`/projects/${projectId}/items/${budgetItemId}`)}
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: spacing.lg, gap: spacing.sm, paddingBottom: spacing.xxxl * 2 },
});
