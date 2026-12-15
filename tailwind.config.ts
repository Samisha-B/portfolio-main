import type { Config } from 'tailwindcss';

// Every colour comes from a CSS variable in globals.css (as RGB channels), so one edit there
// re-themes the whole site and opacity modifiers like text-peach/70 keep working.
const v = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Sangfroid palette (master brief). Class names are kept from earlier versions.
        ink: v('ink'), // #170B1D Midnight Plum
        deep: v('deep'), // #421966 Deep Plum with a hint of Electric Violet, for gradients
        royal: v('royal'), // #50227D violet-plum surface
        orchid: v('orchid'), // #C7A5E8 Soft Lavender
        peach: v('peach'), // #FFF0E8 Porcelain Cream (class name kept)
        champagne: v('champagne'), // #EEDAE8 cream with a lavender tint
        rose: v('rose'), // #D8A8BB Dusty Rose
        dusty: v('dusty'), // lavender-cream tint for secondary text on dark
        bloom: v('bloom'), // alias of Dusty Rose
        hot: v('hot'), // #F02D91 Electric Pink: accents and the main CTA
        violet: v('violet'), // violet-plum
        lavender: v('lavender'),
        // Older class names used by the gallery, carousel, inner pages, footer and forms.
        plum: v('plum'), aubergine: v('aubergine'), blush: v('blush'), blossom: v('blossom'), peony: v('peony'), charcoal: v('charcoal'), mist: v('mist'), // plum = #35104F Deep Plum
      },
      fontFamily: { display: ['var(--font-display)', 'sans-serif'], body: ['var(--font-body)', 'sans-serif'], serif: ['var(--font-serif)', 'serif'] },
      letterSpacing: { tightest: '-0.045em' },
    },
  },
  plugins: [],
};
export default config;
