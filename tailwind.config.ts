import type { Config } from 'tailwindcss';

// Every colour comes from a CSS variable in globals.css (as RGB channels), so one edit there
// re-themes the whole site and opacity modifiers like text-peach/70 keep working.
const v = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Sangfroid palette
        ink: v('ink'), // #211020 Deep Plum
        deep: v('deep'), // plum toward violet, for gradients
        royal: v('royal'), // #7135A3 Royal Violet
        orchid: v('orchid'), // #B98AD5 Soft Orchid
        peach: v('peach'), // #F8F2F7 Lavender White (class name kept)
        champagne: v('champagne'), // #F4E8D9 Champagne
        rose: v('rose'), // #D58BAA Dusty Rose
        dusty: v('dusty'), // orchid-white tint for secondary text on dark
        bloom: v('bloom'), // alias of Dusty Rose
        hot: v('hot'), // accent: Soft Orchid on dark, Royal Violet inside light sections
        violet: v('violet'), // Royal Violet
        lavender: v('lavender'),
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
