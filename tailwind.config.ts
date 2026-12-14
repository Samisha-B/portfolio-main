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
        ink: v('ink'), // #160913 Ink Plum: dark backgrounds and dark text
        deep: v('deep'), // #331231 Deep Plum: secondary dark surfaces
        royal: v('royal'), // #562156 Royal Plum: gradients and variation
        peach: v('peach'), // #FCEAE3 Peach Cream: light backgrounds and text on dark
        dusty: v('dusty'), // #E7BBC9 Dusty Pink: soft secondary accents and secondary text
        bloom: v('bloom'), // #EC88AD Soft Pink: decorative accents
        hot: v('hot'), // #EA4599 Hot Pink: signature accent and CTAs
        violet: v('violet'), // #812EA3 Electric Violet: interactive details and gradients
        // Older class names used by inner pages, footer and forms. They resolve to the palette above.
        // The protected gallery and carousel are wrapped in .legacy-palette, which restores their originals.
        plum: v('plum'), aubergine: v('aubergine'), blush: v('blush'), blossom: v('blossom'), peony: v('peony'), charcoal: v('charcoal'), mist: v('mist'),
      },
      fontFamily: { display: ['var(--font-display)', 'sans-serif'], body: ['var(--font-body)', 'sans-serif'], serif: ['var(--font-serif)', 'serif'] },
      letterSpacing: { tightest: '-0.045em' },
    },
  },
  plugins: [],
};
export default config;
