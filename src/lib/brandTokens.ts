// SINGLE SOURCE OF TRUTH for every colour on the site (Phase 1 of the redesign brief).
// layout.tsx injects `brandCss` into <head> as :root variables. Tailwind colours (tailwind.config.ts) and
// globals.css only reference those variables. Change a hex here and the whole site follows.
// Components must use Tailwind classes or var(--...) and never raw hex values.

export const palette = {
  violet: '#5b24b5', // primary: tunnel, CTA, buttons on light
  ink: '#14081f', // aubergine ink: text, dark sections
  ink800: '#1f0d33', // raised dark surfaces
  mid: '#3a1673', // deep purple: gradient mid-stop
  glow: '#6b2fc0', // glows only
  hot: '#ff3d9a', // accent. Large type, lines and shapes only on light
  hotHover: '#ff5fae',
  hotDeep: '#e02c86', // button wipe fill
  pinkText: '#d1157a', // small pink text on light (>= 4.5:1)
  peach: '#fdf1ee', // bright section background
  pearl: '#fff9f6', // brightest surface
  peach200: '#f6d9d6', // cards, active rows
  lavender: '#c9a6ea', // soft accents
  rose: '#d8a8bb',
  dusty: '#e0c7e8', // secondary text on dark
  mutedInk: '#5d4b70', // secondary text on light
  textOnDark: '#f6ecff',
  textOnLight: '#1a0d26',
} as const;

const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
};

// Tailwind colour name -> hex. Legacy names (plum, blush, blossom, peony, charcoal, mist, aubergine) are kept so existing classes keep working.
const tw: Record<string, string> = {
  ink: palette.ink,
  deep: palette.ink800,
  royal: palette.violet,
  'royal-deep': palette.mid,
  mid: palette.mid,
  glow: palette.glow,
  orchid: palette.lavender,
  lavender: palette.lavender,
  peach: palette.peach,
  pearl: palette.pearl,
  champagne: palette.peach200,
  rose: palette.rose,
  bloom: palette.rose,
  dusty: palette.dusty,
  hot: palette.hot,
  violet: palette.violet,
  pinktext: palette.pinkText,
  muted: palette.mutedInk,
  plum: palette.ink800,
  aubergine: palette.ink800,
  blush: palette.peach,
  blossom: palette.lavender,
  peony: palette.rose,
  charcoal: palette.mid,
  mist: palette.peach200,
};

const vars: string[] = [];
for (const [k, hex] of Object.entries(tw)) vars.push(`--c-${k}:${rgb(hex)}`, `--color-${k}:${hex}`);
vars.push(
  `--ink-900:${palette.ink}`, `--ink-800:${palette.ink800}`, `--purple-700:${palette.mid}`, `--purple-500:${palette.glow}`,
  `--pink-500:${palette.hot}`, `--pink-400:${palette.hotHover}`, `--pink-600:${palette.hotDeep}`,
  `--peach-50:${palette.peach}`, `--peach-200:${palette.peach200}`,
  `--text-on-dark:${palette.textOnDark}`, '--text-on-dark-muted:rgba(246,236,255,.68)',
  `--text-on-light:${palette.textOnLight}`, '--text-on-light-muted:rgba(26,13,38,.72)',
  '--hair-dark:rgba(255,255,255,.12)', '--hair-light:rgba(26,13,38,.12)',
);

// On light sections small pink text and rails switch to the AA-safe pink; buttons keep --color-hot.
export const brandCss = `:root{${vars.join(';')}}[data-theme='light']{--c-hot:${rgb(palette.pinkText)}}`;
