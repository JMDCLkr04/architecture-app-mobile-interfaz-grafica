import { create } from 'zustand';

import { DEFAULT_THEME_MODE, THEME_MODE_ORDER, THEMES } from '@/lib/theme/palettes';
import { readStoredThemeMode, saveStoredThemeMode } from '@/lib/theme/theme.storage';
import type { ThemeColors, ThemeMode } from '@/lib/theme/palettes';

interface ThemeState {
  mode: ThemeMode;
  isHydrated: boolean;
  hydrate: () => Promise<void>;
  setMode: (mode: ThemeMode) => Promise<void>;
  cycleMode: () => Promise<void>;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  mode: DEFAULT_THEME_MODE,
  isHydrated: false,

  hydrate: async () => {
    const mode = await readStoredThemeMode().catch(() => DEFAULT_THEME_MODE);
    set({ mode, isHydrated: true });
  },

  setMode: async (mode) => {
    await saveStoredThemeMode(mode);
    set({ mode });
  },

  cycleMode: async () => {
    const currentIndex = THEME_MODE_ORDER.indexOf(get().mode);
    const nextMode = THEME_MODE_ORDER[(currentIndex + 1) % THEME_MODE_ORDER.length];
    await saveStoredThemeMode(nextMode);
    set({ mode: nextMode });
  },
}));

export function useThemeColors(): ThemeColors {
  return useThemeStore((state) => THEMES[state.mode]);
}
