import type { CSSProperties, ReactNode } from 'react';

// Eight isometric line illustrations, one per step. Same projection, same 1.5px stroke, same 16:10 frame.
// Violet strokes, pink accents only, lavender fills at 14%, faint blueprint grid, no text, no people.
// Micro-animations are CSS classes (pa-*) defined in ProcessSection and play when the panel is active.
const C = 0.866;
const S = 0.5;
const OX = 160;
const OY = 112;
type Pt = [number, number];
const P = (x: number, y: number, z = 0): Pt => [OX + (x - y) * C, OY + (x + y) * S - z];
const pts = (a: Pt[]) => a.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
const path = (a: Pt[]) => a.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
const dl = (s: number): CSSProperties => ({ ['--d' as string]: `${s}s` }) as CSSProperties;
const hot: CSSProperties = { stroke: 'var(--color-hot)' };
const hotFill: CSSProperties = { stroke: 'var(--color-hot)', fill: 'var(--color-hot)' };

function Box({ x, y, z = 0, w, dp, h, accent, cls, style }: { x: number; y: number; z?: number; w: number; dp: number; h: number; accent?: boolean; cls?: string; style?: CSSProperties }) {
  const top = pts([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + dp, z + h), P(x, y + dp, z + h)]);
  const left = pts([P(x, y + dp, z), P(x + w, y + dp, z), P(x + w, y + dp, z + h), P(x, y + dp, z + h)]);
  const right = pts([P(x + w, y, z), P(x + w, y + dp, z), P(x + w, y + dp, z + h), P(x + w, y, z + h)]);
  return (
    <g className={cls} style={{ ...(accent ? hot : {}), ...style }}>
      <polygon points={left} style={{ fillOpacity: 0.5 }} />
      <polygon points={right} style={{ fillOpacity: 1.4 }} />
      <polygon points={top} />
    </g>
  );
}

function Frame({ id, children }: { id: string; children: ReactNode }) {
  return (
    <svg viewBox='0 0 320 200' className='h-full w-full' aria-hidden style={{ fill: 'rgb(var(--c-orchid) / .14)', stroke: 'var(--color-royal)', strokeWidth: 1.5, strokeLinejoin: 'round', strokeLinecap: 'round' }}>
      <defs>
        <pattern id={`g-${id}`} width='16' height='16' patternUnits='userSpaceOnUse'>
          <path d='M16 0H0V16' fill='none' strokeWidth='0.5' style={{ stroke: 'rgb(var(--c-royal) / .12)' }} />
        </pattern>
        <radialGradient id={`o-${id}`} cx='50%' cy='55%' r='60%'>
          <stop offset='0' stopColor='white' stopOpacity='0.7' />
          <stop offset='1' stopColor='white' stopOpacity='0' />
        </radialGradient>
      </defs>
      <rect width='320' height='200' fill={`url(#o-${id})`} stroke='none' />
      <rect width='320' height='200' fill={`url(#g-${id})`} stroke='none' />
      {children}
    </svg>
  );
}

const line = (a: Pt[], delay: number, extra?: CSSProperties) => <path className='pa-draw' pathLength={1} style={{ ...dl(delay), ...extra, fill: 'none' }} d={path(a)} />;

// 01 Our process: stepped blocks with a dashed route and a travelling pink dot.
function S1() {
  const route = path([P(-50, 0, 12), P(-10, 0, 28), P(30, 0, 44), P(60, 0, 44)]);
  return (
    <Frame id='s1'>
      <Box x={-70} y={-20} w={40} dp={40} h={12} />
      <Box x={-30} y={-20} w={40} dp={40} h={28} />
      <Box x={10} y={-20} w={40} dp={40} h={44} accent />
      <path d={route} fill='none' strokeDasharray='3 4' style={hot} />
      <circle r='3.5' style={hotFill}><animateMotion dur='3.4s' repeatCount='indefinite' path={route} /></circle>
    </Frame>
  );
}

// 02 Discovery: a notebook, notes being written, sticky notes and a pen.
function S2() {
  return (
    <Frame id='s2'>
      <Box x={-55} y={-30} w={80} dp={60} h={4} />
      {[0, 1, 2, 3].map((i) => <g key={i}>{line([P(-45, -18 + i * 12, 4), P(i % 2 ? 14 : 4, -18 + i * 12, 4)], 0.2 + i * 0.25)}</g>)}
      <Box x={38} y={-36} w={24} dp={24} h={2} accent />
      <Box x={-84} y={8} w={20} dp={20} h={2} />
      <path d={path([P(26, 14, 6), P(52, -14, 34)])} fill='none' style={hot} />
    </Frame>
  );
}

// 03 Audit: a dashboard slab with bars, and a magnifier sweeping across it.
function S3() {
  const bars: [number, number][] = [[-48, 10], [-28, 24], [-8, 16], [12, 34]];
  return (
    <Frame id='s3'>
      <Box x={-60} y={-36} w={110} dp={72} h={6} />
      {bars.map(([x, h], i) => <Box key={x} x={x} y={-12} z={6} w={14} dp={14} h={h} accent={i === 3} />)}
      {line([P(-52, 20, 6), P(30, 20, 6)], 0.3)}
      <g className='pa-sweep'>
        <circle cx='196' cy='84' r='22' style={{ ...hot, fill: 'rgb(255 255 255 / .35)' }} />
        <path d='M212 100 L232 122' fill='none' style={hot} />
      </g>
    </Frame>
  );
}

// 04 Strategy: nodes on a plane connect with drawn lines into a map.
function S4() {
  const n: [number, number][] = [[-48, -22], [-8, -30], [34, -16], [-30, 12], [14, 22]];
  const e: [number, number][] = [[0, 1], [1, 2], [0, 3], [3, 4], [2, 4], [1, 4]];
  return (
    <Frame id='s4'>
      <Box x={-70} y={-42} w={130} dp={84} h={3} />
      {e.map(([a, b], i) => <g key={i}>{line([P(n[a][0], n[a][1], 3), P(n[b][0], n[b][1], 3)], 0.2 + i * 0.22, i === 5 ? hot : undefined)}</g>)}
      {n.map(([x, y], i) => <Box key={i} x={x - 5} y={y - 5} z={3} w={10} dp={10} h={8} accent={i === 4} />)}
    </Frame>
  );
}

function Laptop({ x, y, w, dp, sh, children }: { x: number; y: number; w: number; dp: number; sh: number; children?: ReactNode }) {
  return (
    <g>
      <Box x={x} y={y} w={w} dp={dp} h={4} />
      <polygon points={pts([P(x, y, 4), P(x + w, y, 4), P(x + w, y, 4 + sh), P(x, y, 4 + sh)])} style={{ fillOpacity: 0.8 }} />
      {children}
    </g>
  );
}

// 05 Execution: a laptop with a design window and a code window; code lines write in.
function S5() {
  return (
    <Frame id='s5'>
      <Laptop x={-48} y={-24} w={96} dp={60} sh={62}>
        <polygon points={pts([P(-42, -24, 12), P(-2, -24, 12), P(-2, -24, 56), P(-42, -24, 56)])} style={{ fill: 'white', fillOpacity: 0.5 }} />
        <circle cx={P(-22, -24, 38)[0]} cy={P(-22, -24, 38)[1]} r='7' style={hot} />
        {[0, 1, 2, 3].map((i) => <g key={i}>{line([P(4, -24, 50 - i * 9), P(40 - (i % 2) * 14, -24, 50 - i * 9)], 0.2 + i * 0.25)}</g>)}
        <path className='pa-blink' d={path([P(32, -24, 14), P(32, -24, 22)])} fill='none' style={hot} />
      </Laptop>
    </Frame>
  );
}

// 06 QA and launch: laptop and phone, a connection line that draws, and check marks that pop in one after another.
function S6() {
  const check = (x: number, y: number, d: number) => (
    <g transform={`translate(${x} ${y})`}><path className='pa-pop' style={{ ...dl(d), ...hot }} d='M-5 0 L-1 4 L6 -5' fill='none' /></g>
  );
  return (
    <Frame id='s6'>
      <Laptop x={-74} y={-20} w={70} dp={46} sh={46} />
      <Box x={26} y={-12} w={26} dp={4} h={50} />
      {line([P(-4, -20, 30), P(26, -12, 30)], 0.5, hot)}
      {check(P(-60, -20, 40)[0], P(-60, -20, 40)[1], 0.2)}
      {check(P(-40, -20, 24)[0], P(-40, -20, 24)[1], 0.5)}
      {check(P(-20, -20, 40)[0], P(-20, -20, 40)[1], 0.8)}
      {check(P(38, -10, 24)[0], P(38, -10, 24)[1], 1.1)}
    </Frame>
  );
}

// 07 Performance: bars rise, a line chart draws left to right, and the pink endpoint pulses.
function S7() {
  const hs = [8, 14, 12, 22, 32];
  const top = hs.map((h, i) => P(-48 + i * 20 + 7, -8, 6 + h + 4));
  return (
    <Frame id='s7'>
      <Box x={-60} y={-36} w={116} dp={72} h={6} />
      {hs.map((h, i) => <Box key={i} x={-48 + i * 20} y={-14} z={6} w={14} dp={14} h={h} cls='pa-rise' style={dl(0.15 + i * 0.15) as CSSProperties} />)}
      {line(top, 0.3, hot)}
      <circle className='pa-pulse' cx={top[4][0]} cy={top[4][1]} r='4' style={hotFill} />
    </Frame>
  );
}

// 08 Studio care: a laptop with a looping heartbeat line, a mug with rising steam, and a checklist ticking itself off.
function S8() {
  const beat = path([P(-40, -24, 30), P(-24, -24, 30), P(-17, -24, 46), P(-9, -24, 18), P(-1, -24, 38), P(6, -24, 30), P(30, -24, 30)]);
  const [mx, my] = P(40, 2, 24);
  return (
    <Frame id='s8'>
      <Laptop x={-48} y={-24} w={78} dp={50} sh={56}>
        <path className='pa-beat' pathLength={1} d={beat} fill='none' style={hot} />
      </Laptop>
      <Box x={38} y={-4} w={18} dp={18} h={20} />
      <path d={`M${mx + 12} ${my + 14} q10 2 0 12`} fill='none' />
      <path className='pa-steam' d={`M${mx - 4} ${my - 4} q4 -6 0 -12 t0 -10`} fill='none' style={{ ...dl(0) }} />
      <path className='pa-steam' d={`M${mx + 4} ${my - 4} q4 -6 0 -12 t0 -10`} fill='none' style={{ ...dl(0.9) }} />
      <g transform='translate(232 124)'>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x='0' y={i * 18} width='12' height='12' rx='2' />
            <path className='pa-pop' style={{ ...dl(0.3 + i * 0.5), ...hot }} d={`M2 ${i * 18 + 6} L5 ${i * 18 + 9} L10 ${i * 18 + 3}`} fill='none' />
            <path d={`M18 ${i * 18 + 6} H${48 - i * 6}`} fill='none' />
          </g>
        ))}
      </g>
    </Frame>
  );
}

export const illustrations = [S1, S2, S3, S4, S5, S6, S7, S8];
