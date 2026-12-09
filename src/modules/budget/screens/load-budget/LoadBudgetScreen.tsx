import { formatMoney } from '@/lib/format';
import { colors, fontSize, radius, spacing } from '@/lib/theme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { ActivityIndicator, Button, ScrollView, StyleSheet, Text, View } from 'react-native';
import { BudgetCategoryCard } from '../../components/BudgetCategoryCard';
import { useCreateBudget } from '../../hooks/mutations/useCreateBudget';
import { usePreviewBudget } from '../../hooks/mutations/usePreviewBudget';
import { usePickBudgetFile } from '../../hooks/usePickBudgetFile';

type LoadBudgetParams = { projectId: string; uri?: string; name?: string; mimeType?: string };

export function LoadBudgetScreen() {
  const router = useRouter();
  const { projectId, uri, name, mimeType } = useLocalSearchParams<LoadBudgetParams>();
  const pickBudgetFile = usePickBudgetFile();

  const { mutate: previewFile, data: preview, isPending: isPreviewing, error: previewError } =
    usePreviewBudget(projectId);
  const { mutate: createBudget, isPending: isCreating } = useCreateBudget(projectId);

  useEffect(() => {
    if (uri && name) previewFile({ uri, name, mimeType });
  }, [uri, name, mimeType, previewFile]);

  // Picking another file updates the route params, which re-runs the preview above.
  const pickAnotherFile = async () => {
    const file = await pickBudgetFile();
    if (file) router.setParams({ ...file });
  };

  const confirm = () => {
    if (!preview) return;
    createBudget(preview, { onSuccess: () => router.back() });
  };

  if (isPreviewing || (!preview && !previewError && uri)) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator />
        <Text style={styles.muted}>Leyendo archivo…</Text>
      </View>
    );
  }

  if (!preview) {
    return (
      <View style={styles.screen}>
        <Text style={styles.title}>Cargar presupuesto</Text>
        {previewError && (
          <ScrollView style={styles.errorBox}>
            <Text style={styles.errorText}>{previewError.message}</Text>
          </ScrollView>
        )}
        <Button title="Elegir otro archivo" onPress={() => void pickAnotherFile()} />
        <Button title="Cancelar" color={colors.muted} onPress={() => router.back()} />
      </View>
    );
  }

  const { summary, warnings, categories } = preview;

  return (
    <ScrollView contentContainerStyle={styles.review}>
      <Text style={styles.title}>Revisar presupuesto</Text>
      <Text>
        {summary.categories} categorías · {summary.items} rubros
      </Text>
      <Text style={styles.total}>Total: {formatMoney(summary.total)}</Text>

      {warnings.length > 0 && (
        <View style={styles.warningBox}>
          <Text style={styles.warningTitle}>Advertencias ({warnings.length})</Text>
          {warnings.map((w, i) => (
            <Text key={i} style={styles.warningText}>
              • {w}
            </Text>
          ))}
        </View>
      )}

      {categories.map((category, i) => (
        <BudgetCategoryCard key={i} category={category} />
      ))}

      {isCreating ? (
        <ActivityIndicator />
      ) : (
        <>
          <Button title="Confirmar y guardar" onPress={confirm} />
          <Button title="Elegir otro archivo" color={colors.muted} onPress={() => void pickAnotherFile()} />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: spacing.lg, paddingTop: spacing.screenTop, gap: spacing.md },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.sm },
  review: { padding: spacing.lg, paddingTop: spacing.screenTop, gap: spacing.sm },
  title: { fontSize: fontSize.title, fontWeight: '600' },
  total: { fontSize: 16, fontWeight: '700' },
  muted: { color: colors.muted },
  errorBox: { maxHeight: 220, backgroundColor: colors.errorBackground, padding: 10, borderRadius: radius.md },
  errorText: { color: colors.errorText },
  warningBox: { backgroundColor: colors.warningBackground, padding: 10, borderRadius: radius.md, gap: spacing.xs },
  warningTitle: { fontWeight: '600', color: colors.warningText },
  warningText: { color: colors.warningText, fontSize: fontSize.caption },
});
