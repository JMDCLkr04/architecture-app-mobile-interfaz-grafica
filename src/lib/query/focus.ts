import { focusManager } from '@tanstack/react-query';
import { AppState, Platform } from 'react-native';

export function initializeQueryFocus(): void {
  if (Platform.OS === 'web') return;

  focusManager.setEventListener((setFocused) => {
    if (AppState.currentState) setFocused(AppState.currentState === 'active');
    const subscription = AppState.addEventListener('change', (state) => {
      setFocused(state === 'active');
    });
    return () => subscription.remove();
  });
}
