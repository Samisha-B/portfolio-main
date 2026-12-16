import type { Config } from 'tailwindcss';

// Every colour comes from a CSS variable (as RGB channels) injected from src/lib/brandTokens.ts,
// so one edit there re-themes the whole site and opacity modifiers like text-peach/70 keep working.
const v = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: v('ink'), deep: v('deep'), royal: v('royal'), orchid: v('orchid'), peach: v('peach'), champagne: v('champagne'),
        rose: v('rose'), dusty: v('dusty'), bloom: v('bloom'), hot: v('hot'), violet: v('violet'), lavender: v('lavender'),
        // Brief additions
        pearl: v('pearl'), mid: v('mid'), glow: v('glow'), pinktext: v('pinktext'), muted: v('muted'),
        // Older class names used by the gallery, carousel, inner pages, footer and forms.
        plum: v('plum'), aubergine: v('aubergine'), blush: v('blush'), blossom: v('blossom'), peony: v('peony'), charcoal: v('charcoal'), mist: v('mist'),
      },
      fontFamily: { display: ['var(--font-display)', 'sans-serif'], body: ['var(--font-body)', 'sans-serif'], serif: ['var(--font-serif)', 'serif'] },
      letterSpacing: { tightest: '-0.045em' },
    },
  },
  plugins: [],
};
export default config;
