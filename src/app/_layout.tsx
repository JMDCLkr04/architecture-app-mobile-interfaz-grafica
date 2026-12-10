import { queryClient } from "@/lib/query/query-client";
import { useSessionStore } from "@/lib/session";
import { initializeQueryFocus } from "@/lib/query/focus";
import { initializeQueryNetwork } from "@/lib/query/online";
import { QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { useEffect } from "react";
import Toast from 'react-native-toast-message';

initializeQueryNetwork();
initializeQueryFocus();

export default function RootLayout() {
  const session = useSessionStore((s) => s.session);
  const isHydrated = useSessionStore((s) => s.isHydrated);
  const hydrate = useSessionStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  if (!isHydrated) return null;

  const isLoggedIn = session !== null;

  return (
    <>
      <QueryClientProvider client={queryClient}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Protected guard={!isLoggedIn}>
            <Stack.Screen name="(auth)"/>
          </Stack.Protected>
          <Stack.Protected guard={isLoggedIn}>
            <Stack.Screen name="(app)"/>
          </Stack.Protected>
        </Stack>
      </QueryClientProvider>
      <Toast />
    </>
    
);
}
