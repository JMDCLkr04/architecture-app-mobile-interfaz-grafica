import { Button, StyleSheet, Text, View } from 'react-native';

interface DatabaseErrorScreenProps {
  onRetry: () => void;
}

export function DatabaseErrorScreen({ onRetry }: DatabaseErrorScreenProps) {
  return (
    <View style={styles.screen}>
      <Text accessibilityRole="alert">No se pudo abrir la base de datos local.</Text>
      <Button title="Reintentar" onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
