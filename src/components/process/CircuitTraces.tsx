import type { CSSProperties } from 'react';

const dl = (s: number): CSSProperties => ({ ['--d' as string]: `${s}s` }) as CSSProperties;

// Copper-pink and violet traces that fan out from the bottom-right of the illustration window, with square pads and via dots.
// ANIMATION: the traces draw (stroke-dashoffset) when the panel is active (see .pa-draw in ProcessSection).
export function CircuitTraces() {
  return (
    <svg aria-hidden viewBox='0 0 150 70' className='pointer-events-none absolute right-2 top-[196px] h-[70px] w-[150px]' fill='none' strokeWidth='1' strokeLinecap='round' strokeLinejoin='round'>
      <g style={{ stroke: 'var(--color-hot)' }}>
        <path className='pa-draw' pathLength={1} style={dl(0.2)} d='M150 4 H112 L100 16 H58' />
        <path className='pa-draw' pathLength={1} style={dl(0.45)} d='M150 18 H128 L114 32 V54 H70' />
      </g>
      <g style={{ stroke: 'var(--color-royal)' }}>
        <path className='pa-draw' pathLength={1} style={dl(0.35)} d='M150 32 H138 L128 42 H96' />
        <path className='pa-draw' pathLength={1} style={dl(0.6)} d='M150 46 H142 L134 54 V68' />
      </g>
      <g style={{ fill: 'var(--color-peach)', stroke: 'var(--color-hot)' }}>
        <rect x='54' y='13' width='5' height='5' />
        <rect x='66' y='51' width='5' height='5' />
        <circle cx='134' cy='68' r='2.5' />
      </g>
      <g style={{ fill: 'var(--color-royal)', stroke: 'none' }}>
        <circle cx='96' cy='42' r='1.8' />
        <circle cx='114' cy='32' r='1.8' />
      </g>
    </svg>
  );
}

// One trace runs down the panel's right edge.
export function EdgeTrace() {
  return (
    <svg aria-hidden viewBox='0 0 10 200' preserveAspectRatio='none' className='pointer-events-none absolute bottom-6 right-1.5 top-[272px] w-2.5' fill='none' strokeWidth='1' strokeLinecap='round'>
      <path className='pa-draw' pathLength={1} style={{ ...dl(0.8), stroke: 'var(--color-hot)' }} d='M5 0 V190' />
      <rect x='2.5' y='190' width='5' height='5' style={{ fill: 'var(--color-peach)', stroke: 'var(--color-hot)' }} />
    </svg>
  );
}
