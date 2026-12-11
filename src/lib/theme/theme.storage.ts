import * as SecureStore from 'expo-secure-store';

import { DEFAULT_THEME_MODE } from '@/lib/theme/palettes';
import type { ThemeMode } from '@/lib/theme/palettes';

const THEME_MODE_KEY = 'theme_mode';
const THEME_MODES: ThemeMode[] = ['light', 'dark', 'highContrast'];

function isThemeMode(value: unknown): value is ThemeMode {
  return typeof value === 'string' && (THEME_MODES as string[]).includes(value);
}

export async function readStoredThemeMode(): Promise<ThemeMode> {
  const stored = await SecureStore.getItemAsync(THEME_MODE_KEY);
  if (!stored) return DEFAULT_THEME_MODE;
  return isThemeMode(stored) ? stored : DEFAULT_THEME_MODE;
}

export function saveStoredThemeMode(mode: ThemeMode): Promise<void> {
  return SecureStore.setItemAsync(THEME_MODE_KEY, mode);
}
