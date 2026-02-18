import React from 'react';
import { useThemeStore } from '../store/useThemeStore';
import type { ThemeType } from '../types/theme';

const ThemeSwitcher: React.FC = () => {
  const { activeThemeType, setTheme } = useThemeStore();

  const themes: { type: ThemeType; label: string }[] = [
    { type: 'ONYX_GOLD', label: 'Onyx & Gold' },
    { type: 'NEON_CORE', label: 'Neon Core' },
    { type: 'ZEN_STONE', label: 'Zen Stone' },
  ];

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex gap-4 p-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
      {themes.map((theme) => (
        <button
          key={theme.type}
          onClick={() => setTheme(theme.type)}
          className={`
            px-6 py-2 rounded-full text-xs font-bold tracking-widest uppercase transition-all duration-300
            ${activeThemeType === theme.type
              ? 'bg-white text-black scale-105'
              : 'text-white/50 hover:text-white hover:bg-white/10'
            }
          `}
        >
          {theme.label}
        </button>
      ))}
    </div>
  );
};

export default ThemeSwitcher;
