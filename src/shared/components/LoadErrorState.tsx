import { Button, StyleSheet, Text, View } from 'react-native';

import { useIsOnline } from '@/lib/query/useIsOnline';
import { spacing } from '@/lib/theme';
import { ErrorState } from '@/shared/components/ErrorState';
import { OFFLINE_MESSAGES } from '@/shared/constants/offline.constants';

interface LoadErrorStateProps {
  message: string;
  onRetry: () => void;
  onBack?: () => void;
}

// Sin internet no tiene sentido "Reintentar": la consulta se repite sola al volver la conexión.
export function LoadErrorState({ message, onRetry, onBack }: LoadErrorStateProps) {
  const isOnline = useIsOnline();
  if (isOnline) return <ErrorState message={message} onRetry={onRetry} onBack={onBack} />;

  return (
    <View style={styles.container}>
      <Text>{OFFLINE_MESSAGES.required}</Text>
      {onBack && <Button title="Volver" onPress={onBack} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg, paddingTop: spacing.screenTop, gap: spacing.sm },
});
