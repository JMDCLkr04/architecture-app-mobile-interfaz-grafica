import { StyleSheet, Text } from 'react-native';

import { colors, fontSize, radius, spacing } from '@/lib/theme';
import { OFFLINE_MESSAGES } from '@/shared/constants/offline.constants';

// Aviso sobre una pantalla que se ve con la copia guardada porque no hay conexión.
export function OfflineNotice() {
  return <Text style={styles.notice}>{OFFLINE_MESSAGES.showingSavedData}</Text>;
}

const styles = StyleSheet.create({
  notice: {
    backgroundColor: colors.warningBackground,
    color: colors.warningText,
    fontSize: fontSize.caption,
    padding: spacing.sm,
    borderRadius: radius.sm,
  },
});
