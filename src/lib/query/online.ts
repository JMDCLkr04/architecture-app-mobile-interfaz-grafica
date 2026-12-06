import { onlineManager } from '@tanstack/react-query';
import { addNetworkStateListener, getNetworkStateAsync, type NetworkState } from 'expo-network';

function isOnline(state: NetworkState): boolean {
  return state.isInternetReachable ?? state.isConnected ?? true;
}

export function initializeQueryNetwork(): void {
  onlineManager.setEventListener((setOnline) => {
    setOnline(false);

    let hasEvent = false;
    const subscription = addNetworkStateListener((state) => {
      hasEvent = true;
      setOnline(isOnline(state));
    });

    void getNetworkStateAsync().then(
      (state) => { if (!hasEvent) setOnline(isOnline(state)); },
      () => { if (!hasEvent) setOnline(true); },
    );

    return () => {
      hasEvent = true;
      subscription.remove();
    };
  });
}
