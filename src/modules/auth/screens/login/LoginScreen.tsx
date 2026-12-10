import { useState } from 'react';
import { ActivityIndicator, Button, Pressable, Text, TextInput, View } from 'react-native';
import { useLogin } from '../../hooks/mutations/useLogin';

export function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const { mutate, isPending, error } = useLogin();
  const theme = isDarkMode
    ? {
        background: '#0f172a',
        text: '#f8fafc',
        inputBackground: '#1e293b',
        inputBorder: '#475569',
        mutedText: '#cbd5e1',
        primary: '#60a5fa',
      }
    : {
        background: '#fff',
        text: '#0f172a',
        inputBackground: '#fff',
        inputBorder: '#ccc',
        mutedText: '#475569',
        primary: '#2563eb',
      };

  const handleLogin = () => mutate({ email, password });

  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 12, backgroundColor: theme.background }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={isDarkMode ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
        onPress={() => setIsDarkMode((current) => !current)}
        style={{ alignSelf: 'flex-end', paddingVertical: 8, paddingHorizontal: 12 }}
      >
        <Text style={{ color: theme.primary, fontWeight: '600' }}>
          {isDarkMode ? 'Tema claro' : 'Tema oscuro'}
        </Text>
      </Pressable>

      <Text style={{ fontSize: 24, fontWeight: '600', color: theme.text }}>Iniciar sesión</Text>

      <TextInput
        placeholder="Correo"
        placeholderTextColor={theme.mutedText}
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
        style={{
          borderWidth: 1,
          borderColor: theme.inputBorder,
          borderRadius: 8,
          padding: 12,
          backgroundColor: theme.inputBackground,
          color: theme.text,
        }}
      />
      <TextInput
        placeholder="Contraseña"
        placeholderTextColor={theme.mutedText}
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={{
          borderWidth: 1,
          borderColor: theme.inputBorder,
          borderRadius: 8,
          padding: 12,
          backgroundColor: theme.inputBackground,
          color: theme.text,
        }}
      />

      {error && <Text style={{ color: 'red' }}>{error.message}</Text>}

      {isPending ? (
        <ActivityIndicator color={theme.primary} />
      ) : (
        <Button title="Entrar" onPress={handleLogin} color={theme.primary} />
      )}
    </View>
  );
}