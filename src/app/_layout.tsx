import { queryClient } from "@/lib/queryClient";
import { useSessionStore } from "@/lib/session";
import { initializeQueryNetwork } from "@/lib/query/online";
import { QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import { useEffect, useState } from "react";
import Toast from 'react-native-toast-message';

export default function RootLayout() {
  const token = useSessionStore((s) => s.token);
  const isHydrated = useSessionStore((s) => s.isHydrated);
  const hydrate = useSessionStore((s) => s.hydrate);
  const [isNetworkReady, setIsNetworkReady] = useState(false);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    let isMounted = true;
    void initializeQueryNetwork().then(() => {
      if (isMounted) setIsNetworkReady(true);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  if (!isHydrated || !isNetworkReady) return null;

  const isLoggedIn = !!token;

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
