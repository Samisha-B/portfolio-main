// Colours now live in src/lib/brandTokens.ts (single source). This file keeps only layout and motion constants.
export const sfTokens = {
  layout: { maxWidth: 1360, sidePadding: 'clamp(20px, 5vw, 80px)', sectionPadding: 'clamp(96px, 12vw, 180px)' },
  motion: { ease: 'expo.out', reveal: 0.9, stagger: 0.06, cursorLerp: 0.15 },
} as const;

// Kept so SfVars keeps compiling. The variables themselves are injected globally from brandTokens.
export const sfCssVars = '';
