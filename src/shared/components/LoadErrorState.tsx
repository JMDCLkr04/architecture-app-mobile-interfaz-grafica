import { Button, StyleSheet, Text, View } from 'react-native';

import { useIsOnline } from '@/lib/query/useIsOnline';
import { spacing } from '@/lib/theme';
import { OFFLINE_MESSAGES } from '@/shared/constants/offline.constants';

interface LoadErrorStateProps {
  message: string;
  onRetry: () => void;
  onBack?: () => void;
}

// Sin internet no se ofrece "Reintentar": la consulta se repite sola al volver la conexión.
export function LoadErrorState({ message, onRetry, onBack }: LoadErrorStateProps) {
  const isOnline = useIsOnline();

  return (
    <View style={styles.container}>
      <Text>{isOnline ? message : OFFLINE_MESSAGES.required}</Text>
      {isOnline && <Button title="Reintentar" onPress={onRetry} />}
      {onBack && <Button title="Volver" onPress={onBack} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg, paddingTop: spacing.screenTop, gap: spacing.sm },
});
