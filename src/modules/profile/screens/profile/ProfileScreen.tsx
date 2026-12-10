import { Alert, Button, StyleSheet, Text, View } from 'react-native';
import Toast from 'react-native-toast-message';

import { logout } from '@/lib/session';
import { colors, fontSize, spacing } from '@/lib/theme';
import { ProfileDetails } from '@/modules/profile/components/ProfileDetails';
import { useProfile } from '@/modules/profile/hooks/useProfile';
import { usePendingProgress } from '@/modules/progress/hooks/queries/usePendingProgress';

export function ProfileScreen() {
  const { fullName, email, roleLabels } = useProfile();
  const { data: pendingCount = 0 } = usePendingProgress((entries) => entries.length);

  const signOut = () => {
    logout().catch(() => Toast.show({ type: 'error', text1: 'No se pudieron borrar los datos guardados en el teléfono.' }));
  };

  // Los avances sin enviar no se borran: se envían cuando esta misma cuenta vuelva a entrar.
  const confirmLogout = () => {
    if (pendingCount === 0) {
      signOut();
      return;
    }
    Alert.alert(
      'Avances sin enviar',
      `Tienes ${pendingCount} avance(s) guardados en el teléfono. Se enviarán cuando vuelvas a iniciar sesión con esta cuenta.`,
      [
        { text: 'Cancelar', style: 'cancel' },
        { text: 'Cerrar sesión', style: 'destructive', onPress: signOut },
      ],
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>
      <ProfileDetails fullName={fullName} email={email} roleLabels={roleLabels} />
      <Button title="Cerrar sesión" color={colors.danger} onPress={confirmLogout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg, paddingTop: spacing.screenTop, gap: spacing.lg },
  title: { fontSize: fontSize.title, fontWeight: '600' },
});
