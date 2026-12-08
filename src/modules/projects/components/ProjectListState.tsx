import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, radius, spacing } from '@/lib/theme';

interface LoadingProps {
  kind: 'loading';
}

interface OfflineProps {
  kind: 'offline';
}

interface NotDownloadedProps {
  kind: 'not-downloaded';
  onRetry: () => void;
}

interface ErrorProps {
  kind: 'error';
  message: string;
  onRetry: () => void;
}

type Props = LoadingProps | OfflineProps | NotDownloadedProps | ErrorProps;

function RetryButton({ onPress }: { onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [styles.retryBtn, pressed && styles.pressed]}
    >
      <Text style={styles.retryLabel}>Reintentar</Text>
    </Pressable>
  );
}

export function ProjectListState(props: Props) {
  if (props.kind === 'loading') {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Cargando proyectos…</Text>
      </View>
    );
  }

  if (props.kind === 'error') {
    return (
      <View style={[styles.box, styles.errorBox]}>
        <Text style={styles.errorText}>{props.message}</Text>
        <RetryButton onPress={props.onRetry} />
      </View>
    );
  }

  if (props.kind === 'offline') {
    return (
      <View style={[styles.box, styles.warningBox]}>
        <Text style={styles.warningText}>
          Conéctate a internet para descargar tus proyectos por primera vez.
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.box, styles.warningBox]}>
      <Text style={styles.warningText}>Aún no se han descargado tus proyectos.</Text>
      <RetryButton onPress={props.onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingTop: spacing.xxxl,
  },
  loadingText: {
    color: colors.muted,
    fontSize: fontSize.body,
  },
  box: {
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.sm,
    marginTop: spacing.md,
  },
  warningBox: {
    backgroundColor: colors.warningBackground,
  },
  warningText: {
    color: colors.warningText,
    fontSize: fontSize.body,
  },
  errorBox: {
    backgroundColor: colors.errorBackground,
  },
  errorText: {
    color: colors.errorText,
    fontSize: fontSize.body,
  },
  retryBtn: {
    alignSelf: 'flex-start',
    minHeight: 44,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    backgroundColor: colors.danger,
    justifyContent: 'center',
    alignItems: 'center',
  },
  retryLabel: {
    color: colors.onPrimary,
    fontSize: fontSize.label,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.6,
  },
});
