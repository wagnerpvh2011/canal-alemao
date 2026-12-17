// Sets and props for Part 3 (Der Riss, 1936-1945). No emblems or insignia anywhere.
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {INK, SW} from './art';
import {Town} from './sets2';

const G: React.FC<{id: string; stops: [number, string][]}> = ({id, stops}) => (
  <linearGradient id={id} x1={0} y1={0} x2={0} y2={1}>{stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient>
);
const Floor: React.FC<{y: number; c: string; line: string}> = ({y, c, line}) => (
  <g><rect y={y} width={1920} height={1080 - y} fill={c} stroke={INK} strokeWidth={SW} />
    {Array.from({length: 4}, (_, i) => <line key={i} x1={0} x2={1920} y1={y + 60 + i * 70} y2={y + 60 + i * 70} stroke={line} strokeWidth={4} />)}</g>
);

// the big shared villa; `lit` 0..1 lights the windows (dusk)
export const Villa: React.FC<{lit?: number; clipKids?: (side: 0 | 1) => React.ReactNode}> = ({lit = 1, clipKids}) => (
  <g>
    <defs><G id="vsky" stops={[[0, '#2f2a52'], [0.6, '#9a5a6a'], [1, '#e9a46a']]} /></defs>
    <rect width={1920} height={1080} fill="url(#vsky)" />
    <circle cx={1650} cy={170} r={50} fill="#f4ecc8" opacity={0.85} />
    {[[180, 760], [1760, 760], [80, 820]].map(([x, y], i) => <g key={i} stroke={INK} strokeWidth={SW}><rect x={x - 12} y={y - 60} width={24} height={160} fill="#4a3428" /><circle cx={x} cy={y - 110} r={110} fill="#3d5a44" /></g>)}
    <g stroke={INK} strokeWidth={SW}>
      <rect x={360} y={340} width={1200} height={560} fill="#e6d6b4" />
      <path d="M320 350 L960 110 L1600 350Z" fill="#8e3f32" />
      <rect x={1300} y={150} width={70} height={140} fill="#7a3a2e" />
      <rect x={860} y={700} width={200} height={200} fill="#5a3a24" />
      <rect x={890} y={210} width={140} height={100} fill={lit > 0.5 ? '#ffd98a' : '#3b4a6a'} />
    </g>
    {[0, 1].map((side) => {
      const x = side ? 1110 : 430;
      return <g key={side}>
        <rect x={x} y={420} width={380} height={250} fill="#3b4a6a" stroke={INK} strokeWidth={SW} />
        <rect x={x} y={420} width={380} height={250} fill="#ffd98a" opacity={lit} />
        <svg x={x} y={420} width={380} height={250} viewBox={`${x} 420 380 250`}>{clipKids?.(side as 0 | 1)}</svg>
        <rect x={x} y={420} width={380} height={250} fill="none" stroke={INK} strokeWidth={SW} />
        <line x1={x + 190} y1={420} x2={x + 190} y2={670} stroke={INK} strokeWidth={8} />
      </g>;
    })}
    <rect y={900} width={1920} height={180} fill="#4a5a3a" stroke={INK} strokeWidth={SW} />
  </g>
);

// dining room, wall + window; the table is a separate front layer
export const DiningRoom: React.FC<{shake?: number}> = ({shake = 0}) => (
  <g>
    <rect width={1920} height={1080} fill="#a9865e" />
    {Array.from({length: 24}, (_, i) => <line key={i} x1={i * 84} y1={0} x2={i * 84} y2={760} stroke="#9a7752" strokeWidth={14} />)}
    <g transform={`translate(860 120) rotate(${shake * 4})`} stroke={INK} strokeWidth={SW}><rect width={200} height={150} fill="#c7a15a" /><rect x={16} y={16} width={168} height={118} fill="#8fb0c0" /></g>
    <g transform="translate(960 40)" stroke={INK} strokeWidth={4}><line x1={0} y1={0} x2={0} y2={60} /><path d="M-70 60 L70 60 L40 110 L-40 110Z" fill="#d8b25a" /><circle cy={120} r={16} fill="#fff1b8" /></g>
    <Floor y={760} c="#6b4a30" line="#4a3020" />
  </g>
);
export const DinnerTable: React.FC<{shake?: number}> = ({shake = 0}) => {
  const f = useCurrentFrame();
  const j = (i: number) => (shake > 0 ? Math.sin(f * 2.3 + i * 2) * 7 * shake : 0);
  return (
    <g stroke={INK} strokeWidth={SW}>
      <rect x={200} y={760} width={1520} height={60} fill="#f4efe2" />
      <path d="M200 820 L1720 820 L1690 1080 L230 1080Z" fill="#e8e0cc" />
      {[420, 760, 1160, 1500].map((x, i) => <g key={x} transform={`translate(${x} ${745 + j(i)})`}><ellipse rx={90} ry={22} fill="#fbf9f2" /><ellipse rx={56} ry={12} fill="#c9a26a" /></g>)}
      {[600, 1330].map((x, i) => <g key={x} transform={`translate(${x} ${700 + j(i + 4)})`}><rect x={-14} y={-60} width={28} height={70} rx={6} fill="#bfe0ee" opacity={0.85} /></g>)}
    </g>
  );
};

// an inner door: `close` 0 open .. 1 shut; `hit` shakes the frame
export const Door: React.FC<{close: number; hit: number}> = ({close, hit}) => {
  const f = useCurrentFrame();
  const sx = hit > 0 ? Math.sin(f * 3.1) * 14 * hit : 0;
  const w = 420 * (0.12 + 0.88 * close);
  return (
    <g transform={`translate(${sx} 0)`}>
      <rect width={1920} height={1080} fill="#b59a74" />
      {Array.from({length: 24}, (_, i) => <line key={i} x1={i * 84} y1={0} x2={i * 84} y2={800} stroke="#a68a62" strokeWidth={14} />)}
      <g stroke={INK} strokeWidth={SW}>
        <rect x={720} y={140} width={480} height={680} fill="#6a4a32" />
        <rect x={750} y={170} width={420} height={650} fill="#2a1d16" />
        <rect x={750} y={170} width={w} height={650} fill="#8a5a36" />
        {close > 0.6 && <><rect x={750 + w * 0.12} y={220} width={w * 0.76} height={240} fill="none" strokeWidth={4} /><rect x={750 + w * 0.12} y={520} width={w * 0.76} height={240} fill="none" strokeWidth={4} /><circle cx={750 + w - 40} cy={500} r={16} fill="#d8b25a" /></>}
      </g>
      <Floor y={820} c="#6b4a30" line="#4a3020" />
    </g>
  );
};

// a plain propeller bomber seen from below, no markings
export const Plane: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#1c1a24" stroke="#0c0b10" strokeWidth={3}>
    <path d="M-160 0 Q-150 -16 0 -16 Q150 -16 170 0 Q150 16 0 16 Q-150 16 -160 0Z" />
    <path d="M-20 -14 L-60 -210 L20 -210 L40 -14Z M-20 14 L-60 210 L20 210 L40 14Z" />
    <path d="M-150 -6 L-180 -70 L-140 -70 L-120 -6Z M-150 6 L-180 70 L-140 70 L-120 6Z" />
    {[-120, -60, 60, 120].map((d) => <ellipse key={d} cx={-30} cy={d} rx={26} ry={12} />)}
  </g>
);

// night sky over the rooftops with searchlights and passing planes
export const NightSky: React.FC<{t: number; planes?: number; flash?: boolean}> = ({t, planes = 4, flash = true}) => {
  const f = useCurrentFrame();
  const fl = flash ? Math.max(0, Math.sin(f * 0.21) - 0.8) * 5 : 0;
  return (
    <g>
      <defs><G id="nsky" stops={[[0, '#0d1022'], [0.7, '#2a2a48'], [1, '#5a3a3a']]} /></defs>
      <rect width={1920} height={1080} fill="url(#nsky)" />
      {Array.from({length: 40}, (_, i) => <circle key={i} cx={random(`s${i}`) * 1920} cy={random(`t${i}`) * 600} r={2 + random(`r${i}`) * 2} fill="#fff" opacity={0.5} />)}
      {[[420, 0.5], [1500, -0.45], [980, 0.15]].map(([x, a], i) => {
        const ang = (a as number) + Math.sin(t * 0.7 + i * 2) * 0.35;
        return <path key={i} d={`M${x} 1000 L${(x as number) + Math.sin(ang) * 1200 - 70} ${1000 - Math.cos(ang) * 1200} L${(x as number) + Math.sin(ang) * 1200 + 70} ${1000 - Math.cos(ang) * 1200}Z`} fill="#f4ecc8" opacity={0.16} />;
      })}
      {Array.from({length: planes}, (_, i) => <Plane key={i} x={-300 + ((t * 170 + i * 520) % 2500)} y={160 + (i % 2) * 170 + i * 30} s={0.5 + (i % 3) * 0.12} />)}
      <rect width={1920} height={1080} fill="#ff9a4a" opacity={fl * 0.25} />
      {/* rooftops */}
      <path d="M0 820 L120 820 L190 720 L260 820 L420 820 L420 760 L560 660 L700 760 L700 820 L900 820 L960 600 L1020 820 L1200 820 L1290 700 L1380 820 L1560 820 L1560 740 L1680 680 L1800 740 L1800 820 L1920 820 L1920 1080 L0 1080Z" fill="#14121c" stroke={INK} strokeWidth={SW} />
      {[[250, 860], [610, 780], [1330, 860], [1700, 780]].map(([x, y], i) => <rect key={i} x={x} y={y} width={40} height={50} fill="#ffcf7a" opacity={0.35 + 0.3 * fl} />)}
    </g>
  );
};

// inside the air-raid shelter: concrete, a bench, a single lamp, a vent showing the sky
export const Bunker: React.FC<{t: number; door?: number; vent?: boolean}> = ({t, door = 0, vent = true}) => {
  const f = useCurrentFrame();
  const sway = Math.sin(f * 0.12) * 6;
  const shake = Math.max(0, Math.sin(f * 0.21) - 0.8) * 5;
  return (
    <g transform={`translate(${Math.sin(f * 2.7) * 4 * shake} 0)`}>
      <rect width={1920} height={1080} fill="#5a5a5e" />
      {Array.from({length: 9}, (_, r) => <line key={r} x1={0} x2={1920} y1={r * 100} y2={r * 100} stroke="#4c4c50" strokeWidth={5} />)}
      <path d="M0 0 L1920 0 L1920 90 Q960 150 0 90Z" fill="#3e3e42" stroke={INK} strokeWidth={SW} />
      {vent && <g stroke={INK} strokeWidth={SW}><rect x={860} y={140} width={200} height={110} fill="#0d1022" />
        <g opacity={0.9}><svg x={860} y={140} width={200} height={110} viewBox="0 0 200 110"><g transform={`translate(${((t * 60) % 320) - 60} 55) scale(0.18)`}><Plane x={0} y={0} /></g></svg></g>
        {[0, 1, 2, 3].map((i) => <line key={i} x1={880 + i * 50} y1={140} x2={880 + i * 50} y2={250} strokeWidth={6} />)}</g>}
      <g transform={`translate(560 110) rotate(${sway})`} stroke={INK} strokeWidth={4}><line x1={0} y1={0} x2={0} y2={120} /><path d="M-40 120 L40 120 L26 150 L-26 150Z" fill="#3a3a40" /><circle cy={160} r={14} fill="#ffe7a0" /></g>
      <ellipse cx={560 + sway * 6} cy={760} rx={520} ry={120} fill="#ffe7a0" opacity={0.12} />
      <g stroke={INK} strokeWidth={SW}>
        <rect x={1540} y={300} width={300} height={560} fill="#3a3a3e" />
        <rect x={1560} y={320} width={260 * (1 - door * 0.85)} height={520} fill="#6a6a62" />
        {door > 0.2 && <rect x={1560 + 260 * (1 - door * 0.85)} y={320} width={260 * door * 0.85} height={520} fill="#e9a46a" opacity={0.25} />}
      </g>
      <rect y={860} width={1920} height={220} fill="#3e3e42" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 6}, (_, i) => <circle key={i} cx={random(`d${i}`) * 1920} cy={((f * 3 + random(`e${i}`) * 900) % 900)} r={3} fill="#cfcfc8" opacity={0.5 * Math.min(1, shake * 2)} />)}
    </g>
  );
};

// a long bench in the shelter (front layer)
export const ShelterBench: React.FC<{x: number; w: number}> = ({x, w}) => (
  <g stroke={INK} strokeWidth={SW}><rect x={x} y={860} width={w} height={36} fill="#6b5a44" /><rect x={x + 30} y={896} width={28} height={140} fill="#4a3d2e" /><rect x={x + w - 58} y={896} width={28} height={140} fill="#4a3d2e" /></g>
);

// army jeep (plain olive, a white star on the hood is the usual US marking)
export const Jeep: React.FC<{x: number; y: number; s?: number; t?: number}> = ({x, y, s = 1, t = 0}) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 22) * 2}) scale(${s})`} stroke={INK} strokeWidth={SW}>
    <path d="M-300 -60 L-300 -170 L-60 -170 L-20 -250 L40 -250 L20 -170 L300 -150 L300 -60Z" fill="#6b6c44" />
    <rect x={-300} y={-100} width={600} height={40} fill="#5a5a38" />
    <rect x={-40} y={-250} width={8} height={80} fill="#3a3a30" />
    <path d="M160 -130 l14 30 l32 2 l-25 20 l9 32 l-30 -18 l-30 18 l9 -32 l-25 -20 l32 -2Z" fill="#f2efe2" strokeWidth={3} />
    {[-190, 190].map((wx) => <g key={wx} transform={`translate(${wx} -40) rotate(${t * 500})`}><circle r={70} fill="#222" /><circle r={30} fill="#6b6c44" /><line x1={-30} x2={30} y1={0} y2={0} strokeWidth={4} /></g>)}
  </g>
);

// a crate of war material (no markings except a stencil word)
export const Crate: React.FC<{x: number; y: number; s?: number; word?: string}> = ({x, y, s = 1, word = 'KRIEG'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={SW}>
    <rect x={-150} y={-110} width={300} height={110} fill="#6b6c44" />
    <line x1={-150} y1={-55} x2={150} y2={-55} strokeWidth={4} />
    <text y={-40} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={44} fill="#e9e3c8" stroke="none" letterSpacing={4}>{word}</text>
  </g>
);

// prison window bars over a scene
export const Bars: React.FC<{k?: number}> = ({k = 1}) => (
  <g opacity={k}>
    <rect width={1920} height={1080} fill="#2a2a34" opacity={0.35} />
    {Array.from({length: 9}, (_, i) => <rect key={i} x={140 + i * 210} y={-20} width={34} height={1120} fill="#3a3a44" stroke={INK} strokeWidth={SW} />)}
    <rect x={-20} y={300} width={1960} height={30} fill="#3a3a44" stroke={INK} strokeWidth={SW} />
  </g>
);

// round army helmet and a piece of tent canvas, materials left over from the war
export const Helmet: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={SW}>
    <path d="M-120 0 Q-120 -130 0 -130 Q120 -130 120 0Z" fill="#5f6440" /><rect x={-140} y={-10} width={280} height={20} rx={10} fill="#4e5334" />
  </g>
);
export const Canvas: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={SW}>
    <path d="M-160 -60 L150 -80 L170 50 L-150 70Z" fill="#8a8458" />
    {[-90, 0, 90].map((d) => <line key={d} x1={d - 10} y1={-70} x2={d + 10} y2={62} stroke="#6d6a44" strokeWidth={4} strokeDasharray="12 8" />)}
  </g>
);

// the town at night, darkened, for "the night people still talk about"
export const NightTown: React.FC = () => (
  <g>
    <Town river />
    <rect width={1920} height={1080} fill="#0d1230" opacity={0.68} />
    <circle cx={1500} cy={150} r={60} fill="#f4ecc8" />
    {[[140, 600], [520, 640], [1180, 620], [1620, 600]].map(([x, y], i) => <rect key={i} x={x} y={y} width={60} height={70} fill="#ffcf7a" opacity={0.55} />)}
  </g>
);
