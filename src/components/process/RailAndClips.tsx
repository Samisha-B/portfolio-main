import { processTokens as T } from '@/lib/processTokens';

// Hidden gradient definition shared by every clip.
export function ClipDefs() {
  const m = T.metal;
  return (
    <svg width='0' height='0' className='absolute' aria-hidden focusable='false'>
      <defs>
        <linearGradient id='pc-metal' x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stopColor={m.hi} />
          <stop offset='0.5' stopColor={m.mid} />
          <stop offset='1' stopColor={m.lo} />
        </linearGradient>
      </defs>
    </svg>
  );
}

// A metal binder clip: hinge bar, spring wire handle, jaw with a small highlight, and a short soft shadow.
export function Clip({ className = '' }: { className?: string }) {
  const m = T.metal;
  return (
    <svg aria-hidden width='34' height='46' viewBox='0 0 34 46' className={`pointer-events-none absolute z-10 ${className}`} style={{ filter: 'drop-shadow(0 3px 2px rgb(var(--c-ink) / .25))' }}>
      <path d='M9 6 C9 -3 25 -3 25 6' fill='none' stroke={m.dark} strokeWidth='1.6' strokeLinecap='round' />
      <rect x='3' y='5' width='28' height='8' rx='2.5' fill='url(#pc-metal)' stroke={m.dark} strokeWidth='0.8' />
      <path d='M6 13 H28 V34 Q28 40 22 40 H12 Q6 40 6 34 Z' fill='url(#pc-metal)' stroke={m.dark} strokeWidth='0.8' />
      <circle cx='9' cy='9' r='1.6' fill={m.dark} />
      <circle cx='25' cy='9' r='1.6' fill={m.dark} />
      <path d='M10 16 V31' stroke='white' strokeOpacity='0.85' strokeWidth='1.2' strokeLinecap='round' />
    </svg>
  );
}

// Brushed aluminium rail: horizontal metal gradient, a thin specular line on top, a soft shadow on the wall, two end brackets with screws.
// [data-refl] is a faint reflection of the light beam that slides along the rail with scroll (0.6x).
export function Rail({ top = 132 }: { top?: number }) {
  const m = T.metal;
  const bar = `linear-gradient(90deg, ${m.lo} 0%, ${m.hi} 14%, ${m.mid} 38%, ${m.hi} 62%, ${m.mid} 82%, ${m.lo} 100%)`;
  return (
    <div aria-hidden className='pointer-events-none absolute inset-x-0 z-[5]' style={{ top }}>
      <div className='relative h-[10px]' style={{ background: bar, boxShadow: '0 8px 14px -4px rgb(var(--c-ink) / .28), 0 2px 3px rgb(var(--c-ink) / .18)' }}>
        <span className='absolute inset-x-0 top-0 h-px bg-white/90' />
        <span className='absolute inset-x-0 bottom-0 h-px' style={{ background: m.dark, opacity: 0.4 }} />
        <div className='absolute inset-0 overflow-hidden'>
          <span data-refl className='absolute inset-y-0 -left-[300px] w-[300px]' style={{ background: 'linear-gradient(90deg, transparent, rgb(255 255 255 / .75), transparent)' }} />
        </div>
      </div>
      {[0, 1].map((s) => (
        <span key={s} className={`absolute -top-[5px] h-5 w-5 rounded-[3px] ${s ? 'right-3' : 'left-3'}`} style={{ background: `linear-gradient(135deg, ${m.hi}, ${m.lo})`, boxShadow: '0 2px 4px rgb(var(--c-ink) / .3)' }}>
          <span className='absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full' style={{ background: m.dark }} />
        </span>
      ))}
    </div>
  );
}

// A short rail piece with two clips, used above each panel on mobile and in reduced-motion mode.
export function RailSegment() {
  const m = T.metal;
  return (
    <div aria-hidden className='relative mx-auto h-[10px] w-full' style={{ background: `linear-gradient(90deg, ${m.lo}, ${m.hi} 30%, ${m.mid} 60%, ${m.lo})`, boxShadow: '0 6px 10px -4px rgb(var(--c-ink) / .25)' }}>
      <span className='absolute inset-x-0 top-0 h-px bg-white/90' />
    </div>
  );
}

// Cable that dips between this panel's right clip and the next panel's left clip. Sways with scroll velocity (see ProcessSection).
export function CableSpan() {
  const { w, gap } = T.panel;
  const x0 = w * 0.78;
  const dx = gap + w * 0.44;
  return (
    <svg aria-hidden data-cable viewBox={`0 0 ${dx} 40`} width={dx} height='40' className='pointer-events-none absolute z-[6] overflow-visible' style={{ left: x0, top: -14, transformOrigin: '0 0' }}>
      <path d={`M0 0 Q${dx / 2} 38 ${dx} 0`} fill='none' stroke={T.cable} strokeWidth='1.6' strokeLinecap='round' />
    </svg>
  );
}
