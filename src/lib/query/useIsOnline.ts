import { onlineManager } from '@tanstack/react-query';
import { useSyncExternalStore } from 'react';

const subscribe = (onChange: () => void) => onlineManager.subscribe(onChange);
const getIsOnline = () => onlineManager.isOnline();

// Mismo estado de red que usa TanStack Query (conectado con expo-network en el arranque).
export function useIsOnline(): boolean {
  return useSyncExternalStore(subscribe, getIsOnline);
}
