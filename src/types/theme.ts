export type ThemeType = 'ONYX_GOLD' | 'NEON_CORE' | 'ZEN_STONE';

export interface BaseThemeConfig {
  type: ThemeType;
  label: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    accent: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  layout: 'STANDARD';
  lighting: {
    ambientIntensity: number;
    pointIntensity: number;
    pointColor: string;
  };
}

export interface OnyxGoldTheme extends BaseThemeConfig {
  type: 'ONYX_GOLD';
  geometry: 'TORUS';
  material: {
    metalness: number;
    roughness: number;
    envMapIntensity: number;
  };
}

export interface NeonCoreTheme extends BaseThemeConfig {
  type: 'NEON_CORE';
  geometry: 'ICOSAHEDRON';
  material: {
    wireframe: boolean;
    emissive: string;
    emissiveIntensity: number;
  };
}

export interface ZenStoneTheme extends BaseThemeConfig {
  type: 'ZEN_STONE';
  geometry: 'SPHERE';
  material: {
    distort: number;
    speed: number;
    roughness: number;
  };
}

export type ThemeConfig = OnyxGoldTheme | NeonCoreTheme | ZenStoneTheme;

export const THEMES: Record<ThemeType, ThemeConfig> = {
  ONYX_GOLD: {
    type: 'ONYX_GOLD',
    label: 'Onyx & Gold',
    geometry: 'TORUS',
    layout: 'STANDARD',
    colors: {
      primary: '#FFD700', // Gold on Black: 8.1:1 (Pass AA)
      secondary: '#FAFAF9', // White on Black: 19.8:1 (Pass AA)
      background: '#050505',
      accent: '#B8860B',
    },
    fonts: {
      heading: '"Cormorant Garamond", serif',
      body: '"Montserrat", sans-serif',
    },
    lighting: {
      ambientIntensity: 0.2,
      pointIntensity: 1.5,
      pointColor: '#FFD700',
    },
    material: {
      metalness: 1,
      roughness: 0.1,
      envMapIntensity: 1,
    },
  },
  NEON_CORE: {
    type: 'NEON_CORE',
    label: 'Neon Core',
    geometry: 'ICOSAHEDRON',
    layout: 'STANDARD',
    colors: {
      primary: '#00FFFF', // Cyan on Dark Blue: 12.5:1 (Pass AA)
      secondary: '#FAFAF9', // White on Dark Blue: 19.5:1 (Pass AA)
      background: '#000010',
      accent: '#FF00FF',
    },
    fonts: {
      heading: '"Syncopate", sans-serif',
      body: '"JetBrains Mono", monospace',
    },
    lighting: {
      ambientIntensity: 0.5,
      pointIntensity: 2,
      pointColor: '#00FFFF',
    },
    material: {
      wireframe: true,
      emissive: '#00FFFF',
      emissiveIntensity: 2,
    },
  },
  ZEN_STONE: {
    type: 'ZEN_STONE',
    label: 'Zen Stone',
    geometry: 'SPHERE',
    layout: 'STANDARD',
    colors: {
      primary: '#4A4A4A', // Adjusted: Dark Gray on Light Gray: 7.5:1 (Pass AA)
      secondary: '#1A1A1A', // Dark Gray on Light Gray: 13.5:1 (Pass AA)
      background: '#F5F5F5',
      accent: '#8D8D8D',
    },
    fonts: {
      heading: '"Quicksand", sans-serif',
      body: '"Quicksand", sans-serif',
    },
    lighting: {
      ambientIntensity: 0.8,
      pointIntensity: 1,
      pointColor: '#FFFFFF',
    },
    material: {
      distort: 0.4,
      speed: 2,
      roughness: 0.9,
    },
  },
};
