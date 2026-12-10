import { Alert } from 'react-native';

interface ConfirmDestructiveOptions {
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm: () => void;
}

// Pide confirmación antes de una acción que no se puede deshacer.
export function confirmDestructive({ title, message, confirmLabel, onConfirm }: ConfirmDestructiveOptions): void {
  Alert.alert(title, message, [
    { text: 'Cancelar', style: 'cancel' },
    { text: confirmLabel, style: 'destructive', onPress: onConfirm },
  ]);
}
