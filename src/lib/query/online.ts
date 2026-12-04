import { onlineManager } from '@tanstack/react-query';
import { addNetworkStateListener, getNetworkStateAsync, type NetworkState } from 'expo-network';

let readiness: Promise<void> | undefined;

function isOnline(state: NetworkState): boolean {
  return state.isInternetReachable ?? state.isConnected ?? true;
}

export function initializeQueryNetwork(): Promise<void> {
  readiness ??= new Promise<void>((resolve) => {
    onlineManager.setEventListener((setOnline) => {
      let hasEvent = false;
      const subscription = addNetworkStateListener((state) => {
        hasEvent = true;
        setOnline(isOnline(state));
        resolve();
      });

      void getNetworkStateAsync().then((state) => {
        if (!hasEvent) setOnline(isOnline(state));
      }).then(resolve, resolve);

      return () => subscription.remove();
    });
  }).catch(() => undefined);

  return readiness;
}
