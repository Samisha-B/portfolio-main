'use client';

import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES } from '@/lib/siteContent';
import { useMotion } from '../home/motionKit';

type Layout = 'zig' | 'col';

// The "coming soon" tag only shows while the automation service is not live (it is read from siteContent, so it never contradicts the services page).
const automationLive = SERVICES.find((s) => s.slug === 'ai-automation')?.live ?? true;

// depth = how far (in px) a node moves with the mouse: front nodes move more than back ones (8 to 24px).
const NODES = [
  { label: 'Brand', depth: 12, icon: 'M12 3 L19 12 L12 21 L5 12 Z M12 3 V13' },
  { label: 'Website', depth: 20, icon: 'M3 6 H21 V19 H3 Z M3 10 H21 M6 8 H6.01 M9 8 H9.01' },
  { label: 'Automation', depth: 8, icon: 'M12 9 A3 3 0 1 0 12 15 A3 3 0 1 0 12 9 M12 3 V6 M12 18 V21 M3 12 H6 M18 12 H21' },
  { label: 'You grow', depth: 24, icon: 'M4 18 L10 12 L14 15 L21 7 M15 7 H21 V13' },
];

const GEOM = {
  zig: { w: 420, h: 500, nw: 170, nh: 68, pts: [[120, 70], [300, 190], [120, 310], [300, 430]] },
  col: { w: 260, h: 340, nw: 200, nh: 56, pts: [[130, 34], [130, 122], [130, 210], [130, 298]] },
} as const;

// Where each node starts: x, y, rotation, scale (scattered at different depths).
const SCATTER = {
  zig: [[-70, -50, -14, 0.8], [80, -70, 12, 0.85], [-90, 60, -10, 0.9], [100, 70, 16, 0.75]],
  col: [[-50, -30, -12, 0.7], [60, -40, 10, 0.75], [-60, 30, -8, 0.8], [70, 40, 12, 0.7]],
} as const;

// A "pipeline coming together" graphic. The default markup is the finished, connected pipeline (what reduced-motion users see).
// With motion: nodes glide in, connectors draw, nodes light up, then a light travels the pipeline. Only transform, opacity and stroke-dashoffset animate.
export default function PipelineArt({ layout }: { layout: Layout }) {
  const ref = useRef<HTMLDivElement>(null);
  const { w, h, nw, nh, pts } = GEOM[layout];

  const ctrl = (a: readonly number[], b: readonly number[]) => {
    const x1 = a[0], y1 = a[1] + nh / 2, x2 = b[0], y2 = b[1] - nh / 2, m = (y2 - y1) / 2;
    return { x1, y1, x2, y2, m };
  };
  const conns = pts.slice(0, -1).map((a, i) => { const k = ctrl(a, pts[i + 1]); return `M${k.x1} ${k.y1} C${k.x1} ${k.y1 + k.m} ${k.x2} ${k.y2 - k.m} ${k.x2} ${k.y2}`; });
  const full = `M${pts[0][0]} ${pts[0][1] + nh / 2} ` + pts.slice(0, -1).map((a, i) => { const k = ctrl(a, pts[i + 1]); return `C${k.x1} ${k.y1 + k.m} ${k.x2} ${k.y2 - k.m} ${k.x2} ${k.y2} L${k.x2} ${k.y2 + nh}`; }).join(' ');

  useMotion(ref, (el, c) => {
    gsap.registerPlugin(ScrollTrigger);
    const all = (s: string) => Array.from(el.querySelectorAll<SVGElement>(s));
    const nodes = all('[data-node]');
    const pars = all('[data-par]');
    const cons = all('[data-conn]') as unknown as SVGPathElement[];
    const lits = all('[data-lit]');
    const pulses = all('[data-pulse]');
    const glow = all('[data-glow]');
    const sc = SCATTER[layout];

    // Starting state: scattered, faded, nothing connected or lit yet.
    gsap.set(nodes, { transformOrigin: '50% 50%', x: (i: number) => sc[i][0], y: (i: number) => sc[i][1], rotation: (i: number) => sc[i][2], scale: (i: number) => sc[i][3], opacity: 0.12 });
    gsap.set(cons, { strokeDashoffset: 1 });
    gsap.set([...lits, ...glow], { opacity: 0 });

    // Where each node sits along the travelling light's path (0 to 1), from real segment lengths.
    const lens = cons.map((p) => p.getTotalLength());
    const total = lens.reduce((a, b) => a + b, 0) + (NODES.length - 1) * nh;
    const frac = NODES.map((_, i) => (i === 0 ? 0 : (lens.slice(0, i).reduce((a, b) => a + b, 0) + (i - 1) * nh + nh / 2) / total));

    // Idle loop (about 4s): a pink light travels the pipeline and each node pulses as it passes.
    const idle = gsap.timeline({ repeat: -1, paused: true });
    idle.fromTo(pulses, { strokeDashoffset: 0.08 }, { strokeDashoffset: -1, duration: 4, ease: 'none' }, 0);
    nodes.forEach((n, i) => idle.fromTo(n, { scale: 1 }, { scale: 1.06, duration: 0.3, yoyo: true, repeat: 1, ease: 'sine.inOut' }, Math.min(3.35, Math.max(0, frac[i] * 4 - 0.15))));

    let ready = false;
    let inView = false;
    const sync = () => { if (ready && inView) idle.play(); else idle.pause(); };

    // Entrance: nodes glide into the zig-zag top to bottom, then each connector draws and lights the next node. "You grow" is last, with a soft glow.
    const tl = gsap.timeline({ paused: true, onComplete: () => { gsap.set(pulses, { opacity: 1 }); ready = true; sync(); } });
    tl.to(nodes, { x: 0, y: 0, rotation: 0, scale: 1, opacity: 1, duration: 1.2, stagger: 0.18, ease: 'power3.out' }, 0);
    tl.to(lits[0], { opacity: 1, duration: 0.4 }, 0.9);
    cons.forEach((cn, i) => {
      const at = 1.2 + i * 0.75;
      tl.to(cn, { strokeDashoffset: 0, duration: 0.7, ease: 'power2.inOut' }, at);
      tl.to(lits[i + 1], { opacity: 1, duration: 0.4 }, at + 0.6);
    });
    tl.to(glow, { opacity: 1, duration: 1 }, 1.2 + (cons.length - 1) * 0.75 + 0.7);

    ScrollTrigger.create({ trigger: el, start: 'top 80%', once: true, onEnter: () => tl.play() });
    const vis = ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onToggle: (s) => { inView = s.isActive; sync(); } });
    inView = vis.isActive;

    // Mouse parallax (desktop with a real cursor only): front nodes move more than back ones.
    let off = () => {};
    if (c.fine) {
      const sec = (el.closest('section') ?? el) as HTMLElement;
      const xs = pars.map((p) => gsap.quickTo(p, 'x', { duration: 0.9, ease: 'power3.out' }));
      const ys = pars.map((p) => gsap.quickTo(p, 'y', { duration: 0.9, ease: 'power3.out' }));
      const mv = (e: PointerEvent) => {
        const r = sec.getBoundingClientRect();
        const px = ((e.clientX - r.left) / r.width - 0.5) * 2;
        const py = ((e.clientY - r.top) / r.height - 0.5) * 2;
        pars.forEach((_, i) => { xs[i](px * NODES[i].depth); ys[i](py * NODES[i].depth * 0.7); });
      };
      const lv = () => pars.forEach((_, i) => { xs[i](0); ys[i](0); });
      sec.addEventListener('pointermove', mv);
      sec.addEventListener('pointerleave', lv);
      off = () => { sec.removeEventListener('pointermove', mv); sec.removeEventListener('pointerleave', lv); };
    }
    return () => off();
  });

  const gid = `pl-glow-${layout}`;
  return (
    <div ref={ref} className={layout === 'zig' ? 'h-full w-full' : 'w-full'}>
      <svg viewBox={`0 0 ${w} ${h}`} className={layout === 'zig' ? 'block h-full w-full' : 'block h-auto w-full'} preserveAspectRatio='xMidYMid meet' fill='none' aria-hidden focusable='false'>
        <defs>
          <radialGradient id={gid}>
            <stop offset='0' stopColor='#ff4fa3' stopOpacity='0.45' />
            <stop offset='1' stopColor='#ff4fa3' stopOpacity='0' />
          </radialGradient>
        </defs>

        <g>{conns.map((d, i) => <path key={i} d={d} stroke='white' strokeOpacity='0.16' strokeWidth='1.5' />)}</g>
        <g>{conns.map((d, i) => <path key={i} data-conn d={d} pathLength={1} strokeWidth='2' strokeLinecap='round' style={{ stroke: 'var(--color-hot)', strokeDasharray: 1, strokeDashoffset: 0 }} />)}</g>

        <g opacity='0' data-pulse>
          <path d={full} pathLength={1} strokeWidth='9' strokeLinecap='round' style={{ stroke: 'var(--color-hot)', strokeOpacity: 0.25, strokeDasharray: '0.07 3' }} />
          <path d={full} pathLength={1} strokeWidth='3.5' strokeLinecap='round' style={{ stroke: 'var(--color-hot)', strokeDasharray: '0.07 3' }} />
        </g>

        {pts.map((p, i) => {
          const [cx, cy] = p;
          const x = cx - nw / 2;
          const y = cy - nh / 2;
          const tag = NODES[i].label === 'Automation' && !automationLive;
          return (
            <g key={NODES[i].label} data-par>
              {i === NODES.length - 1 && <circle data-glow cx={cx} cy={cy} r={nw * 0.7} fill={`url(#${gid})`} />}
              <g data-node style={{ transformBox: 'fill-box', transformOrigin: '50% 50%' }}>
                <rect x={x} y={y} width={nw} height={nh} rx='18' style={{ fill: 'var(--ink-800)' }} />
                <rect x={x} y={y} width={nw} height={nh} rx='18' fill='white' fillOpacity='0.07' stroke='white' strokeOpacity='0.28' />
                <rect data-lit x={x} y={y} width={nw} height={nh} rx='18' strokeWidth='1.5' style={{ fill: 'var(--color-hot)', fillOpacity: 0.14, stroke: 'var(--color-hot)' }} />
                <g transform={`translate(${x + 18} ${cy - 12})`} stroke='white' strokeOpacity='0.9' strokeWidth='1.6' strokeLinecap='round' strokeLinejoin='round'>
                  <path d={NODES[i].icon} />
                </g>
                <text x={x + 52} y={tag ? cy - 2 : cy + 5} fill='white' style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: 15, fontWeight: 300 }}>{NODES[i].label}</text>
                {tag && (
                  <g>
                    <rect x={x + 52} y={cy + 6} width='74' height='16' rx='8' strokeOpacity='0.7' style={{ stroke: 'var(--color-hot)' }} />
                    <text x={x + 89} y={cy + 17.5} textAnchor='middle' fill='white' style={{ fontFamily: 'var(--font-body), sans-serif', fontSize: 8.5, fontWeight: 500, letterSpacing: '0.12em', textTransform: 'uppercase' }}>Coming soon</text>
                  </g>
                )}
              </g>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
