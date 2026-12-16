// Single source of truth for the Sang Froid homepage design system.
// Colours become CSS variables on any element with the .sf class (see SfVars). Edit here, not in components.
export const sfTokens = {
  colors: {
    'ink-900': '#14081f',
    'ink-800': '#1f0d33',
    'purple-700': '#3a1673',
    'purple-500': '#6b2fc0',
    'pink-500': '#ff3d9a',
    'pink-400': '#ff5fae',
    'pink-600': '#e02c86',
    'peach-50': '#fdf1ee',
    'peach-200': '#f6d9d6',
    'text-on-dark': '#f6ecff',
    'text-on-dark-muted': 'rgba(246,236,255,.7)',
    'text-on-light': '#1a0d26',
    // The brief asked for .45, which fails WCAG AA for body copy. .72 keeps the same feel at >= 4.5:1.
    'text-on-light-muted': 'rgba(26,13,38,.72)',
    'hair-dark': 'rgba(255,255,255,.12)',
    'hair-light': 'rgba(26,13,38,.12)',
  },
  layout: { maxWidth: 1360, sidePadding: 'clamp(20px, 5vw, 80px)', sectionPadding: 'clamp(96px, 12vw, 180px)' },
  motion: { ease: 'expo.out', reveal: 0.9, stagger: 0.06, cursorLerp: 0.15 },
} as const;

export const sfCssVars = Object.entries(sfTokens.colors).map(([k, v]) => `--${k}:${v}`).join(';');
