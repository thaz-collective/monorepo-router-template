// Adjusted from shadcn/ui's design variables (https://github.com/shadcn-ui/ui/tree/main/apps/v4/registry/bases/aria),
// Adjustments made from it

import * as stylex from '@stylexjs/stylex';

export const fonts = stylex.defineVars({
  sans: 'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
  heading: () => fonts.sans,
  mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
});

/** Semantic colors (shadcn `--background`, `--primary`, …). */
export const theme = stylex.defineVars({
  background: 'var(--background)',
  foreground: 'var(--foreground)',

  card: 'light-dark(oklch(1 0 0), oklch(0.205 0 0))',
  cardForeground: 'light-dark(oklch(0.145 0 0), oklch(0.985 0 0))',

  popover: 'light-dark(oklch(1 0 0), oklch(0.205 0 0))',
  popoverForeground: 'light-dark(oklch(0.145 0 0), oklch(0.985 0 0))',

  primary: 'light-dark(oklch(0.205 0 0), oklch(0.922 0 0))',
  primaryForeground: 'light-dark(oklch(0.985 0 0), oklch(0.205 0 0))',

  secondary: 'light-dark(oklch(0.97 0 0), oklch(0.269 0 0))',
  secondaryForeground: 'light-dark(oklch(0.205 0 0), oklch(0.985 0 0))',

  muted: 'light-dark(oklch(0.97 0 0), oklch(0.269 0 0))',
  mutedForeground: 'light-dark(oklch(0.556 0 0), oklch(0.708 0 0))',

  accent: 'light-dark(oklch(0.97 0 0), oklch(0.269 0 0))',
  accentForeground: 'light-dark(oklch(0.205 0 0), oklch(0.985 0 0))',

  destructive: 'light-dark(oklch(0.577 0.245 27.325), oklch(0.704 0.191 22.216))',

  border: 'light-dark(oklch(0.922 0 0), oklch(1 0 0 / 10%))',

  input: 'light-dark(oklch(0.922 0 0), oklch(1 0 0 / 15%))',

  ring: 'light-dark(oklch(0.708 0 0), oklch(0.556 0 0))',

  chart1: 'oklch(0.809 0.105 251.813)',
  chart2: 'oklch(0.623 0.214 259.815)',
  chart3: 'oklch(0.546 0.245 262.881)',
  chart4: 'oklch(0.488 0.243 264.376)',
  chart5: 'oklch(0.424 0.199 265.638)',

  sidebar: 'light-dark(oklch(0.985 0 0), oklch(0.205 0 0))',
  sidebarForeground: 'light-dark(oklch(0.145 0 0), oklch(0.985 0 0))',
  sidebarPrimary: 'light-dark(oklch(0.205 0 0), oklch(0.488 0.243 264.376))',
  sidebarPrimaryForeground: 'light-dark(oklch(0.985 0 0), oklch(0.985 0 0))',
  sidebarAccent: 'light-dark(oklch(0.97 0 0), oklch(0.269 0 0))',
  sidebarAccentForeground: 'light-dark(oklch(0.205 0 0), oklch(0.985 0 0))',
  sidebarBorder: 'light-dark(oklch(0.922 0 0), oklch(1 0 0 / 10%))',
  sidebarRing: 'light-dark(oklch(0.708 0 0), oklch(0.556 0 0))',
});

const radiusVar = stylex.defineConsts({
  radius: `var(--radius, 0.45rem)`,
});

export const radius = stylex.defineConsts({
  sm: `calc(${radiusVar} * 0.6)`,
  md: `calc(${radiusVar} * 0.8)`,
  lg: `${radiusVar}`,
  xl: `calc(${radiusVar} * 1.4)`,
  '2xl': `calc(${radiusVar} * 1.8)`,
  '3xl': `calc(${radiusVar} * 2.2)`,
  '4xl': `calc(${radiusVar} * 2.6)`,
});

export const motion = stylex.defineVars({
  enterOpacity: '1',
  enterScale: '1',
  enterRotate: '0deg',
  enterTranslateX: '0px',
  enterTranslateY: '0px',
  exitOpacity: '1',
  exitScale: '1',
  exitRotate: '0deg',
  exitTranslateX: '0px',
  exitTranslateY: '0px',
});

export const keyframes = stylex.defineConsts({
  enter: stylex.keyframes({
    from: {
      opacity: motion.enterOpacity,
      transform: `translate3d(${motion.enterTranslateX}, ${motion.enterTranslateY}, 0) scale3d(${motion.enterScale}, ${motion.enterScale}, ${motion.enterScale}) rotate(${motion.enterRotate})`,
    },
  }),
  exit: stylex.keyframes({
    to: {
      opacity: motion.exitOpacity,
      transform: `translate3d(${motion.exitTranslateX}, ${motion.exitTranslateY}, 0) scale3d(${motion.exitScale}, ${motion.exitScale}, ${motion.exitScale}) rotate(${motion.exitRotate})`,
    },
  }),
  spin: stylex.keyframes({
    to: {
      transform: 'rotate(360deg)',
    },
  }),
});
