import { StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, radius, spacing } from '@/lib/theme';

interface Props {
  lastSyncedAt: number | null;
  isRefreshPaused: boolean;
  readError: Error | null;
  syncError: Error | null;
}

export function ProjectSyncNotice({ lastSyncedAt, isRefreshPaused, readError, syncError }: Props) {
  const hasNotice = lastSyncedAt !== null || isRefreshPaused || readError || syncError;
  if (!hasNotice) return null;

  const syncLabel =
    lastSyncedAt !== null ? new Date(lastSyncedAt).toLocaleString('es-EC') : null;

  return (
    <View style={styles.container}>
      {syncLabel !== null && (
        <Text style={styles.sync}>Última actualización: {syncLabel}</Text>
      )}
      {isRefreshPaused && (
        <Text style={styles.warning}>
          Lista guardada. Actualización en espera de conexión.
        </Text>
      )}
      {readError && (
        <Text style={styles.error}>No se pudo releer la lista guardada.</Text>
      )}
      {syncError && !isRefreshPaused && (
        <Text style={styles.warning}>
          No se pudo actualizar la lista. Se muestran los proyectos guardados.
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.xs,
    marginBottom: spacing.sm,
  },
  sync: {
    fontSize: fontSize.caption,
    color: colors.muted,
  },
  warning: {
    fontSize: fontSize.caption,
    color: colors.warningText,
    backgroundColor: colors.warningBackground,
    borderRadius: radius.md,
    padding: spacing.sm,
  },
  error: {
    fontSize: fontSize.caption,
    color: colors.errorText,
    backgroundColor: colors.errorBackground,
    borderRadius: radius.md,
    padding: spacing.sm,
  },
});
