import { MutationCache, QueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

declare module '@tanstack/react-query' {
  interface Register {
    mutationMeta: {
      // La pantalla muestra el error en su contenido: no hace falta el toast global.
      showsErrorInline?: boolean;
    };
  }
}

export const queryClient = new QueryClient({
  // Toda mutación que falla avisa con un toast, salvo las pantallas que ya muestran el error en su contenido.
  mutationCache: new MutationCache({
    onError: (error, _variables, _onMutateResult, mutation) => {
      if (mutation.meta?.showsErrorInline) return;
      Toast.show({ type: 'error', text1: error.message });
    },
  }),
  defaultOptions: {
    mutations: { networkMode: 'always' },
    queries: { staleTime: 60_000, retry: 1 },
  },
});
