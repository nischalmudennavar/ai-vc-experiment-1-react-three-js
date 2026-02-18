import { create } from 'zustand';
import { subscribeWithSelector } from 'zustand/middleware';
import type { ThemeType, ThemeConfig } from '../types/theme';
import { THEMES } from '../types/theme';

export interface ThemeState {
  activeThemeType: ThemeType;
  config: ThemeConfig;
}

export interface ThemeActions {
  setTheme: (type: ThemeType) => void;
}

export type ThemeStore = ThemeState & ThemeActions;

export const useThemeStore = create<ThemeStore>()(
  subscribeWithSelector((set) => ({
    activeThemeType: 'ONYX_GOLD',
    config: THEMES.ONYX_GOLD,
    setTheme: (type: ThemeType) => set({
      activeThemeType: type,
      config: THEMES[type]
    }),
  }))
);
