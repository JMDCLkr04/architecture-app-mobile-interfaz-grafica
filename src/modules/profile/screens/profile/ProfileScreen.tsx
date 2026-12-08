import { Button, StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, spacing } from '@/lib/theme';
import { ProfileDetails } from '@/modules/profile/components/ProfileDetails';
import { useProfile } from '@/modules/profile/hooks/useProfile';

export function ProfileScreen() {
  const { fullName, email, roleLabels, logout } = useProfile();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Perfil</Text>
      <ProfileDetails fullName={fullName} email={email} roleLabels={roleLabels} />
      <Button title="Cerrar sesión" color={colors.danger} onPress={() => void logout()} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: spacing.lg, paddingTop: spacing.screenTop, gap: spacing.lg },
  title: { fontSize: fontSize.title, fontWeight: '600' },
});
