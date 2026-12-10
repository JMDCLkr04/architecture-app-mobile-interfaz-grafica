import { useCallback } from 'react';
import type { ImageSource } from 'expo-image';

import { useSessionStore } from '@/lib/session';

// Las fotos se sirven con la misma sesión que la API: la imagen viaja con el token.
export function useApiImageSource() {
  const token = useSessionStore((state) => state.session?.token);

  return useCallback(
    (path: string): ImageSource => ({
      uri: new URL(path, process.env.EXPO_PUBLIC_API_URL).toString(),
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      cacheKey: path,
    }),
    [token],
  );
}
