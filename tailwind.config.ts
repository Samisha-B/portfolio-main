import type { Config } from 'tailwindcss';

// Every colour comes from a CSS variable in globals.css (as RGB channels), so one edit there
// re-themes the whole site and opacity modifiers like text-peach/70 keep working.
const v = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Sang Froid palette
        ink: v('ink'), // #180A15 Deep Aubergine: primary dark background and dark text
        deep: v('deep'), // midpoint between aubergine and plum, for smooth dark gradients
        royal: v('royal'), // #3D1746 Rich Plum: secondary dark sections and gradients
        peach: v('peach'), // #FBEAE3 Warm Porcelain: light sections and text on dark
        dusty: v('dusty'), // #DFB7C6 Dusty Blush: subtle surfaces and supporting elements
        bloom: v('bloom'), // soft pink, used only inside highlights
        hot: v('hot'), // #E83E9C Electric Hot Pink: CTAs, highlights, interactive accents
        violet: v('violet'), // deep violet, small details only
        lavender: v('lavender'), // Soft Lavender: sparing transitional accent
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
