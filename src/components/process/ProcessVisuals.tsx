import { useId } from 'react';

// Eight illustrated "photographs", one per process stage. They are drawn compositions in the site's palette
// on a shared warm desk surface, so the set feels like one photo shoot. No stock images, no AI imagery.
// To use a real photograph for any stage, add its path to PHOTOS in ProcessEight.tsx.

const PL = '#35104F';
const MID = '#170B1D';
const CR = '#FFF0E8';
const PK = '#F02D91';
const VP = '#50227D';
const LV = '#C7A5E8';
const RD = '#D1353B';
const PP = '#F6EBDD';

function Frame({ label, children }: { label: string; children: (sh: string) => React.ReactNode }) {
  const id = useId().replace(/:/g, '');
  const sh = `url(#${id}s)`;
  return (
    <svg viewBox='0 0 320 170' role='img' aria-label={label} preserveAspectRatio='xMidYMid slice' className='block h-full w-full'>
      <defs>
        <linearGradient id={`${id}d`} x1='0' y1='0' x2='1' y2='1'>
          <stop offset='0' stopColor='#DCC7A9' />
          <stop offset='1' stopColor='#B89877' />
        </linearGradient>
        <radialGradient id={`${id}v`} cx='50%' cy='45%' r='75%'>
          <stop offset='60%' stopColor={MID} stopOpacity='0' />
          <stop offset='100%' stopColor={MID} stopOpacity='0.42' />
        </radialGradient>
        <filter id={`${id}s`} x='-20%' y='-20%' width='140%' height='150%'>
          <feDropShadow dx='1.5' dy='3' stdDeviation='2.2' floodColor={MID} floodOpacity='0.35' />
        </filter>
      </defs>
      <rect width='320' height='170' fill={`url(#${id}d)`} />
      {children(sh)}
      <rect width='320' height='170' fill={`url(#${id}v)`} />
    </svg>
  );
}

function OurProcess() {
  return (
    <Frame label='A corkboard with pinned photographs joined by red thread'>
      {(sh) => (
        <>
          <rect x='10' y='10' width='300' height='150' rx='3' fill='#A9835C' />
          <rect x='10' y='10' width='300' height='150' rx='3' fill='none' stroke='#6B4A2B' strokeWidth='4' />
          <g filter={sh}>
            <g transform='rotate(-7 72 92)'><rect x='42' y='42' width='60' height='72' fill={CR} /><rect x='47' y='47' width='50' height='48' fill={PL} /><rect x='52' y='56' width='24' height='3' fill={PK} /><rect x='52' y='63' width='36' height='2' fill={LV} /></g>
            <g transform='rotate(4 160 88)'><rect x='130' y='36' width='62' height='76' fill={CR} /><rect x='135' y='41' width='52' height='52' fill={VP} /><circle cx='161' cy='67' r='13' fill={LV} /></g>
            <g transform='rotate(-3 246 92)'><rect x='216' y='46' width='60' height='72' fill={CR} /><rect x='221' y='51' width='50' height='46' fill={MID} /><rect x='227' y='60' width='38' height='5' fill={PK} /><rect x='227' y='70' width='26' height='3' fill={LV} /></g>
          </g>
          <path d='M72 46 Q116 60 161 40 Q205 60 246 50' stroke={RD} strokeWidth='1.6' fill='none' />
          {[[72, 46], [161, 40], [246, 50]].map(([x, y]) => <circle key={x} cx={x} cy={y} r='3.2' fill='#D8D2DD' stroke='#8C8497' strokeWidth='0.8' />)}
        </>
      )}
    </Frame>
  );
}

function Discovery() {
  return (
    <Frame label='An open notebook with handwritten notes, a pencil and a sticky note'>
      {(sh) => (
        <>
          <g filter={sh}>
            <rect x='38' y='24' width='244' height='124' rx='3' fill={PL} />
            <rect x='42' y='28' width='118' height='116' rx='2' fill={PP} />
            <rect x='160' y='28' width='118' height='116' rx='2' fill='#FBF3E8' />
            <path d='M160 28V144' stroke='#CDB9A0' strokeWidth='1.2' />
          </g>
          {[44, 56, 68, 80, 92].map((y) => <path key={y} d={`M52 ${y} q10 -5 20 0 t20 0 t20 0 t12 0`} stroke={VP} strokeWidth='1.2' fill='none' opacity='0.7' />)}
          <rect x='52' y='108' width='96' height='24' rx='2' fill={LV} opacity='0.55' />
          {[46, 64, 82, 100].map((y, i) => <g key={y}><circle cx='176' cy={y} r='2.6' fill={PK} /><rect x='184' y={y - 2} width={82 - i * 11} height='3' rx='1.5' fill={PL} opacity='0.55' /></g>)}
          <path d='M262 28v34l-8 -6 -8 6V28z' fill={PK} />
          <g transform='rotate(-24 240 134)' filter={sh}><rect x='194' y='130' width='92' height='7' fill={VP} /><polygon points='286,130 298,133.5 286,137' fill={PP} /><rect x='194' y='130' width='10' height='7' fill={PK} /></g>
          <g transform='rotate(7 288 50)' filter={sh}><rect x='266' y='26' width='44' height='44' fill='#E6D6F3' /><rect x='272' y='36' width='30' height='2.5' fill={VP} opacity='0.6' /><rect x='272' y='44' width='24' height='2.5' fill={VP} opacity='0.6' /><rect x='272' y='52' width='28' height='2.5' fill={VP} opacity='0.6' /></g>
        </>
      )}
    </Frame>
  );
}

function Audit() {
  return (
    <Frame label='Website screenshots, analytics charts and a magnifying glass over audit notes'>
      {(sh) => (
        <>
          <g filter={sh}>
            <g transform='rotate(-3 80 66)'><rect x='22' y='24' width='116' height='76' rx='3' fill={CR} /><rect x='22' y='24' width='116' height='11' rx='3' fill={PL} /><circle cx='30' cy='29.5' r='1.8' fill={PK} /><circle cx='36' cy='29.5' r='1.8' fill={LV} /><rect x='30' y='42' width='54' height='28' fill={VP} /><rect x='90' y='42' width='40' height='5' fill={PL} opacity='0.5' /><rect x='90' y='52' width='32' height='4' fill={PL} opacity='0.35' /><rect x='30' y='78' width='96' height='4' fill={PL} opacity='0.3' /></g>
            <g transform='rotate(2 190 98)'><rect x='122' y='56' width='132' height='84' rx='3' fill={PP} /><rect x='122' y='56' width='132' height='11' rx='3' fill={VP} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={134 + i * 19} y={128 - (14 + ((i * 17) % 40))} width='11' height={14 + ((i * 17) % 40)} fill={i % 2 ? LV : PL} />)}</g>
          </g>
          <g filter={sh}><rect x='222' y='20' width='80' height='56' rx='3' fill={CR} transform='rotate(5 262 48)' /></g>
          {[0, 1, 2].map((i) => <g key={i} transform='rotate(5 262 48)'><path d={`M232 ${32 + i * 14} l4 4 8 -9`} stroke={PK} strokeWidth='2' fill='none' strokeLinecap='round' /><rect x='250' y={31 + i * 14} width={36 - i * 6} height='3' fill={PL} opacity='0.5' /></g>)}
          <circle cx='86' cy='128' r='19' fill='rgba(255,240,232,0.35)' stroke={PL} strokeWidth='4' />
          <path d='M100 142 L120 160' stroke={PL} strokeWidth='6' strokeLinecap='round' />
        </>
      )}
    </Frame>
  );
}

function Strategy() {
  return (
    <Frame label='A planning desk with a strategy diagram, colour chips and a campaign map'>
      {(sh) => (
        <>
          <g filter={sh}><rect x='22' y='20' width='276' height='130' rx='3' fill={PP} /></g>
          <rect x='40' y='38' width='58' height='28' rx='4' fill={PL} />
          <rect x='132' y='32' width='58' height='28' rx='4' fill={VP} />
          <rect x='224' y='38' width='58' height='28' rx='4' fill={PK} />
          <rect x='84' y='86' width='58' height='28' rx='4' fill={LV} />
          <rect x='180' y='86' width='58' height='28' rx='4' fill={MID} />
          <path d='M98 52 H132 M190 46 H224 M69 66 L100 86 M161 60 L113 86 M171 60 L209 86' stroke={MID} strokeWidth='1.4' strokeDasharray='3 3' fill='none' />
          {[[132, 52], [224, 46], [100, 86], [209, 86]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r='2.4' fill={RD} />)}
          {[PL, VP, PK, LV, CR].map((c, i) => <rect key={c} x={40 + i * 18} y='128' width='14' height='14' fill={c} stroke={MID} strokeOpacity='0.25' />)}
          <path d='M178 134 q16 -16 32 0 t32 0 t32 0' stroke={PK} strokeWidth='1.6' fill='none' />
        </>
      )}
    </Frame>
  );
}

function Execution() {
  return (
    <Frame label='A brand identity board, a website mockup and a campaign creative on a phone'>
      {(sh) => (
        <>
          <g filter={sh}>
            <g transform='rotate(-4 66 76)'><rect x='20' y='32' width='92' height='88' rx='3' fill={CR} /><circle cx='54' cy='68' r='18' fill={PK} /><circle cx='54' cy='68' r='8' fill={CR} /><rect x='78' y='56' width='26' height='3' fill={PL} /><rect x='78' y='64' width='20' height='3' fill={PL} opacity='0.5' />{[PL, VP, PK, LV].map((c, i) => <rect key={c} x={28 + i * 20} y='98' width='16' height='14' fill={c} />)}</g>
            <rect x='100' y='22' width='140' height='98' rx='4' fill={CR} />
            <rect x='100' y='22' width='140' height='11' rx='4' fill={PL} />
            <rect x='108' y='42' width='72' height='44' fill={VP} />
            <rect x='108' y='92' width='40' height='6' fill={PK} />
            <rect x='188' y='42' width='44' height='6' fill={PL} opacity='0.5' />
            <rect x='188' y='54' width='36' height='4' fill={PL} opacity='0.3' />
            <rect x='188' y='64' width='40' height='4' fill={PL} opacity='0.3' />
            <rect x='244' y='40' width='54' height='108' rx='9' fill={MID} />
          </g>
          <rect x='249' y='50' width='44' height='88' rx='4' fill={CR} />
          <rect x='253' y='56' width='36' height='36' fill={PK} />
          <circle cx='271' cy='74' r='9' fill={CR} />
          <rect x='253' y='98' width='30' height='3' fill={PL} />
          <rect x='253' y='106' width='22' height='3' fill={PL} opacity='0.5' />
        </>
      )}
    </Frame>
  );
}

function Launch() {
  return (
    <Frame label='A website shown across laptop, tablet and phone mockups with passed test checks'>
      {(sh) => (
        <>
          <g filter={sh}>
            <rect x='56' y='28' width='150' height='96' rx='5' fill={MID} />
            <rect x='62' y='34' width='138' height='84' rx='2' fill={CR} />
            <path d='M40 128 H222 L212 138 H50 Z' fill='#9C8F9F' />
            <rect x='232' y='56' width='62' height='84' rx='6' fill={MID} />
            <rect x='236' y='60' width='54' height='76' rx='3' fill={CR} />
            <rect x='20' y='84' width='34' height='60' rx='6' fill={MID} />
          </g>
          <rect x='24' y='90' width='26' height='46' rx='3' fill={CR} />
          <rect x='68' y='42' width='72' height='34' fill={VP} />
          <rect x='68' y='82' width='40' height='5' fill={PK} />
          <rect x='148' y='42' width='46' height='5' fill={PL} opacity='0.5' />
          <rect x='148' y='52' width='40' height='4' fill={PL} opacity='0.3' />
          <rect x='68' y='94' width='120' height='16' fill={LV} opacity='0.5' />
          <rect x='241' y='66' width='44' height='24' fill={VP} />
          <rect x='241' y='96' width='30' height='4' fill={PK} />
          <rect x='28' y='96' width='18' height='20' fill={LV} />
          {[[200, 36], [286, 58], [50, 88]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r='9' fill={PK} stroke={CR} strokeWidth='2' /><path d={`M${x - 4} ${y} l3 3 5 -6`} stroke={CR} strokeWidth='2' fill='none' strokeLinecap='round' /></g>)}
        </>
      )}
    </Frame>
  );
}

function Performance() {
  return (
    <Frame label='An analytics dashboard with a rising chart, bars and key performance tiles'>
      {(sh) => (
        <>
          <g filter={sh}>
            <rect x='24' y='20' width='272' height='132' rx='4' fill={CR} />
            <rect x='24' y='20' width='272' height='14' rx='4' fill={PL} />
          </g>
          {[0, 1, 2, 3].map((i) => <g key={i}><rect x={34 + i * 66} y='42' width='58' height='26' rx='3' fill={i === 3 ? PK : PP} /><rect x={40 + i * 66} y='48' width='26' height='3' fill={i === 3 ? CR : PL} opacity='0.7' /><rect x={40 + i * 66} y='56' width='38' height='6' fill={i === 3 ? CR : VP} /></g>)}
          <path d='M36 140 L36 118 L74 112 L112 120 L150 98 L188 102 L226 80 L284 74 L284 140 Z' fill={LV} opacity='0.45' />
          <path d='M36 118 L74 112 L112 120 L150 98 L188 102 L226 80 L284 74' stroke={VP} strokeWidth='2.2' fill='none' strokeLinejoin='round' />
          <circle cx='284' cy='74' r='4' fill={PK} />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={40 + i * 10} y={140 - (10 + ((i * 7) % 16))} width='6' height={10 + ((i * 7) % 16)} fill={PL} opacity='0.55' />)}
        </>
      )}
    </Frame>
  );
}

function StudioCare() {
  return (
    <Frame label='A tidy workspace with a laptop showing a website dashboard, a checklist, a mug and a plant'>
      {(sh) => (
        <>
          <g filter={sh}>
            <rect x='70' y='26' width='150' height='94' rx='5' fill={MID} />
            <rect x='76' y='32' width='138' height='82' rx='2' fill={CR} />
            <path d='M54 124 H236 L226 136 H64 Z' fill='#9C8F9F' />
            <g transform='rotate(-5 36 84)'><rect x='16' y='50' width='50' height='68' fill='#FBF3E8' /></g>
            <ellipse cx='262' cy='126' rx='20' ry='7' fill={PP} />
            <path d='M244 100 H280 V122 Q262 134 244 122 Z' fill={VP} />
          </g>
          <rect x='82' y='38' width='36' height='24' fill={VP} />
          <rect x='124' y='38' width='84' height='5' fill={PL} opacity='0.5' />
          <rect x='124' y='48' width='60' height='4' fill={PL} opacity='0.3' />
          <path d='M82 96 L100 88 L118 92 L140 78 L162 82 L186 66 L206 70' stroke={PK} strokeWidth='2' fill='none' />
          <rect x='82' y='102' width='124' height='6' fill={LV} opacity='0.5' />
          <g transform='rotate(-5 36 84)'>{[0, 1, 2, 3].map((i) => <g key={i}><path d={`M24 ${64 + i * 12} l3 3 5 -6`} stroke={PK} strokeWidth='1.8' fill='none' strokeLinecap='round' /><rect x='36' y={62 + i * 12} width={22 - i * 3} height='3' fill={PL} opacity='0.5' /></g>)}</g>
          <path d='M280 104 q12 2 12 12 q0 8 -12 8' stroke={VP} strokeWidth='3' fill='none' />
          <path d='M300 80 q-10 -12 -2 -26 q12 10 2 26z M300 80 q8 -8 16 -4 q-4 10 -16 4z' fill={LV} />
        </>
      )}
    </Frame>
  );
}

const SCENES = [OurProcess, Discovery, Audit, Strategy, Execution, Launch, Performance, StudioCare];

export function Scene({ index }: { index: number }) {
  const S = SCENES[index] ?? OurProcess;
  return <S />;
}
