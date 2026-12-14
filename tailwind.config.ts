import type { Config } from 'tailwindcss';

// Colours come from CSS variables in globals.css (RGB channels), so one edit there re-themes the site.
const v = (name: string) => `rgb(var(--c-${name}) / <alpha-value>)`;

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Brand palette
        ink: v('primary'), // Deep Aubergine #241027: primary background
        rich: v('rich'), // Rich Plum #432447: secondary surfaces and gradients
        butter: v('accent'), // Butter Yellow #E9CC70: signature accent
        ivory: v('ivory'), // Warm Ivory #F3EBDD: text and light sections
        mauve: v('muted'), // Muted Mauve #B8A4B7: secondary text and details
        // Older token names used across the site. They resolve to the new palette. The protected
        // gallery and carousel are wrapped in .legacy-palette, which restores their original values.
        plum: v('plum'), aubergine: v('aubergine'), blush: v('blush'), blossom: v('blossom'), peony: v('peony'), charcoal: v('charcoal'), mist: v('mist'),
        sf: { plum: '#35104F', midnight: '#170B1D', cream: '#FFF0E8', pink: '#F02D91', violet: '#8D4BE8' },
      },
      fontFamily: { display: ['var(--font-display)', 'sans-serif'], body: ['var(--font-body)', 'sans-serif'], serif: ['var(--font-serif)', 'serif'] },
      letterSpacing: { tightest: '-0.045em' },
    },
  },
  plugins: [],
};
export default config;
