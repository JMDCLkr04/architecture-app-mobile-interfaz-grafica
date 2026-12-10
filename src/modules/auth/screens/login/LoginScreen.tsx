import { StyleSheet, Text, View } from 'react-native';

import { colors, fontSize, spacing } from '@/lib/theme';
import { LoginForm } from '@/modules/auth/components/LoginForm';
import { useLogin } from '@/modules/auth/hooks/mutations/useLogin';

export function LoginScreen() {
  const { mutate, isPending, error } = useLogin();

  return (
    <View style={styles.screen}>
      <Text style={styles.title}>Iniciar sesión</Text>
      <LoginForm isSubmitting={isPending} onSubmit={(payload) => mutate(payload)} />
      {error && <Text style={styles.error}>{error.message}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', padding: spacing.xl, gap: spacing.md },
  title: { fontSize: fontSize.title, fontWeight: '600' },
  error: { color: colors.danger },
});
