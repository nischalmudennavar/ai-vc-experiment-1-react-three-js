
# Project Documentation: React + Three.js + GSAP Scroll

## Purpose
The "Onyx & Gold" application is a premium luxury branding landing page designed to provide an immersive, high-end visual experience. It showcases a minimalist 3D product (a ring) that reacts dynamically as the user scrolls through themed narrative sections like "The Material" and "The Form".

## High-Level Design (HLD)

### 1. Architectural Pattern
The application follows a **"Fixed Background, Scrollable Foreground"** pattern:
- **Background:** A fixed Three.js Canvas that renders a 3D scene covering the entire viewport.
- **Foreground:** Standard HTML/DOM elements that scroll over the 3D scene, providing context and trigger points for animations.

### 2. Core Tech Stack
- **Framework:** React 19 (SPA).
- **3D Rendering:** Three.js integrated via `@react-three/fiber` and `@react-three/drei`.
- **Animation Engine:** GSAP (GreenSock Animation Platform) with the `ScrollTrigger` plugin.
- **Styling:** Tailwind CSS (v4) for responsive layout and high-contrast typography.

### 3. Integration Strategy
GSAP acts as the "bridge" between the DOM's scroll progress and the Three.js scene's properties. By mapping scroll offsets to 3D transformations, the application achieves a seamless interactive storytelling experience.

## Low-Level Design (LLD)

### 1. Configuration-Driven Theming Engine
The application uses a modular theming system defined in `src/types/theme.ts`:
- **Theme Contracts:** Discriminated unions (`ONYX_GOLD`, `NEON_CORE`, `ZEN_STONE`) ensure strict type safety for geometry parameters, material properties, and color palettes.
- **`ThemeEngine` Component:** A specialized Three.js component that:
  - Subscribes to the theme state via Zustand.
  - Dynamically swaps geometries (Torus, Icosahedron, Sphere) and materials (Standard, Distort) based on the active config.
  - Maintains GSAP scroll transformations by targeting a parent `<group>` ref, allowing children to inherit position/rotation/scale during mid-page theme swaps.

### 2. State Management (Zustand)
- **Store (`src/store/useThemeStore.ts`):** Manages the `activeThemeType` and `config` outside the standard React component tree.
- **Performance:** Using Zustand's selective subscriptions (selectors) ensures that only necessary components re-render when the theme changes.
- **Switcher UI:** A fixed `ThemeSwitcher` component provides global access to theme toggling.

### 3. Component Structure
- **`App.tsx`**: Main orchestrator, now dynamically styling the DOM overlay based on the theme config.
- **`ThemeEngine`**: Handles all 3D object logic and GSAP integration.
- **`ThemeSwitcher`**: Fixed UI component for theme selection.

### 4. Scene Composition & Lighting
- **Environment:** Uses `drei`'s `Environment` (studio preset) and `ContactShadows`.
- **Atmosphere:** `Sparkles` and `Float` components.
- **Lighting:** Theme-specific `pointLight` and `ambientLight` settings applied via the configuration engine.
