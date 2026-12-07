import { Button, StyleSheet, Text, View } from 'react-native';

import { spacing } from '@/lib/theme';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
  onBack?: () => void;
}

export function ErrorState({ message, onRetry, onBack }: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <Text>{message}</Text>
      <Button title="Reintentar" onPress={onRetry} />
      {onBack && <Button title="Volver" onPress={onBack} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg, paddingTop: spacing.screenTop, gap: spacing.sm },
});
