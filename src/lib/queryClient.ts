import { MutationCache, QueryClient } from '@tanstack/react-query';
import Toast from 'react-native-toast-message';

export const queryClient = new QueryClient({
  // Toda mutación que falla avisa con un toast, salvo las pantallas que ya muestran el error en su contenido.
  mutationCache: new MutationCache({
    onError: (error, _variables, _onMutateResult, mutation) => {
      if (mutation.meta?.showsErrorInline === true) return;
      Toast.show({ type: 'error', text1: error.message });
    },
  }),
  defaultOptions: {
    mutations: { networkMode: 'always' },
    queries: { staleTime: 60_000, retry: 1 },
  },
});
