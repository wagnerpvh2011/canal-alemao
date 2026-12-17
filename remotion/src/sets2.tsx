// Sets and props for the Adi Dassler video (Franconia, 1900-1950). Same flat style as sets.tsx.
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {INK, SW} from './art';

const G: React.FC<{id: string; stops: [number, string][]; x2?: number; y2?: number}> = ({id, stops, x2 = 0, y2 = 1}) => (
  <linearGradient id={id} x1={0} y1={0} x2={x2} y2={y2}>{stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient>
);

// ---------- a shoe, drawn side-on, toe to the right. kind: work | spike | boot ----------
export const Shoe: React.FC<{x: number; y: number; s?: number; kind?: 'work' | 'spike' | 'boot'; stripes?: number; color?: string; rot?: number}> = ({x, y, s = 1, kind = 'spike', stripes = 0, color, rot = 0}) => {
  const up = color ?? (kind === 'work' ? '#6b4128' : kind === 'boot' ? '#1f1c1f' : '#f1ede2');
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} stroke={INK} strokeWidth={SW} strokeLinejoin="round">
      <path d="M-170 -10 L-170 -110 Q-150 -140 -100 -130 Q-60 -100 -20 -96 Q60 -96 120 -60 Q180 -40 180 -10Z" fill={up} />
      <path d="M-176 -10 L186 -10 Q190 12 170 16 L-170 16 Q-182 12 -176 -10Z" fill={kind === 'work' ? '#3a2416' : '#3b3335'} />
      <path d="M-150 -118 Q-120 -100 -96 -128" fill="none" strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={-60 + i * 26} y1={-104 + i * 4} x2={-40 + i * 26} y2={-90 + i * 4} strokeWidth={4} />)}
      {Array.from({length: stripes}, (_, i) => <path key={i} d={`M${-30 + i * 34} -14 L${10 + i * 34} -96 L${30 + i * 34} -92 L${-8 + i * 34} -14Z`} fill={kind === 'boot' ? '#f1ede2' : '#1d1a1d'} strokeWidth={2} />)}
      {kind === 'spike' && [-120, -40, 40, 110].map((sx) => <path key={sx} d={`M${sx - 8} 16 L${sx} 40 L${sx + 8} 16Z`} fill="#9a9a9a" strokeWidth={3} />)}
      {kind === 'boot' && [-130, -70, 30, 90, 140].map((sx) => <rect key={sx} x={sx - 10} y={16} width={20} height={22} rx={4} fill="#5a5054" strokeWidth={3} />)}
    </g>
  );
};

// ---------- Franconian half-timbered houses on a street, the Aurach in front ----------
const House: React.FC<{x: number; w: number; h: number; c: string; roof: string; seed: number}> = ({x, w, h, c, roof, seed}) => {
  const top = 860 - h;
  return (
    <g stroke={INK} strokeWidth={SW}>
      <rect x={x} y={top} width={w} height={h} fill={c} />
      <path d={`M${x - 20} ${top + 4} L${x + w / 2} ${top - w * 0.55} L${x + w + 20} ${top + 4}Z`} fill={roof} />
      {/* timber frame */}
      <g stroke="#4a2e1f" strokeWidth={9}>
        <line x1={x} y1={top + h * 0.5} x2={x + w} y2={top + h * 0.5} />
        {Array.from({length: 4}, (_, i) => <line key={i} x1={x + (w / 4) * i + w / 8} y1={top} x2={x + (w / 4) * i + w / 8} y2={top + h * 0.5} />)}
        <line x1={x} y1={top} x2={x + w / 4} y2={top + h * 0.5} /><line x1={x + w} y1={top} x2={x + w * 0.75} y2={top + h * 0.5} />
      </g>
      {[0, 1].map((r) => [0.18, 0.62].map((fx) => <rect key={`${r}${fx}`} x={x + w * fx} y={top + 30 + r * h * 0.5} width={w * 0.2} height={h * 0.22} fill={random(`w${seed}${r}${fx}`) > 0.5 ? '#f3d58a' : '#5d7a8c'} strokeWidth={4} />))}
    </g>
  );
};
export const Town: React.FC<{dusk?: boolean; river?: boolean}> = ({dusk, river = true}) => (
  <g>
    <defs><G id={`tsky${dusk}`} stops={dusk ? [[0, '#3b2f5c'], [0.6, '#c06a5e'], [1, '#f0b070']] : [[0, '#8fbcd4'], [1, '#e9dfc4']]} /></defs>
    <rect width={1920} height={1080} fill={`url(#tsky${dusk})`} />
    <ellipse cx={1500} cy={160} rx={220} ry={38} fill="#fff" opacity={dusk ? 0.2 : 0.7} />
    {/* church tower */}
    <g stroke={INK} strokeWidth={SW}><rect x={880} y={180} width={140} height={500} fill="#cdbfa3" /><path d="M860 190 L950 40 L1040 190Z" fill="#4f6a5a" /><circle cx={950} cy={280} r={34} fill="#f3ead2" /></g>
    <House x={-40} w={360} h={430} c="#efe4cc" roof="#9b4a36" seed={1} />
    <House x={360} w={380} h={380} c="#e9d3b0" roof="#7a4a3e" seed={2} />
    <House x={1100} w={380} h={400} c="#efe4cc" roof="#8e3f32" seed={3} />
    <House x={1520} w={420} h={450} c="#e2cfae" roof="#9b4a36" seed={4} />
    <rect x={-20} y={860} width={1960} height={240} fill="#8d8478" stroke={INK} strokeWidth={SW} />
    {river && <path d="M-20 950 Q480 920 960 960 Q1440 1000 1960 950 L1960 1100 L-20 1100Z" fill="#6f9fb4" stroke={INK} strokeWidth={SW} />}
    {river && [0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${120 + i * 300} 1010 q30 -12 60 0`} fill="none" stroke="#d8ecf3" strokeWidth={5} strokeLinecap="round" />)}
  </g>
);

// the town seen from above, split by the river (for the hook)
export const TownMap: React.FC<{split: number}> = ({split}) => (
  <g>
    <rect width={1920} height={1080} fill="#cfc59a" />
    {Array.from({length: 46}, (_, i) => {
      const x = random(`hx${i}`) * 1840 + 40, y = random(`hy${i}`) * 1000 + 40;
      if (Math.abs(y - (540 + Math.sin(x / 300) * 80)) < 90) return null;
      return <g key={i} stroke={INK} strokeWidth={4}><rect x={x - 40} y={y - 28} width={80} height={56} fill={random(`hc${i}`) > 0.5 ? '#9b4a36' : '#b0583e'} /><rect x={x - 40} y={y} width={80} height={28} fill="#7a3a2a" /><line x1={x - 40} y1={y} x2={x + 40} y2={y} /><rect x={x + 12} y={y - 22} width={14} height={14} fill="#5a4a40" strokeWidth={3} /></g>;
    })}
    <path d={`M-20 ${540 + Math.sin(-20 / 300) * 80} ${Array.from({length: 21}, (_, i) => `L${i * 100} ${540 + Math.sin((i * 100) / 300) * 80}`).join(' ')}`} fill="none" stroke="#6f9fb4" strokeWidth={70} />
    <path d={`M0 ${540} ${Array.from({length: 21}, (_, i) => `L${i * 100} ${540 + Math.sin((i * 100) / 300) * 80}`).join(' ')}`} fill="none" stroke="#d0262b" strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - split} />
    <rect width={1920} height={540} fill="#2f6bd0" opacity={0.12 * split} />
    <rect y={540} width={1920} height={540} fill="#d0262b" opacity={0.12 * split} />
  </g>
);

// ---------- rainy football pitch, low angle ----------
export const Pitch: React.FC<{rain?: boolean}> = ({rain = true}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><G id="psky" stops={[[0, '#4a5560'], [1, '#8a949a']]} /><G id="grass" stops={[[0, '#3f7a3a'], [1, '#2a5a28']]} /></defs>
      <rect width={1920} height={1080} fill="url(#psky)" />
      <path d="M0 520 Q960 470 1920 520 L1920 620 L0 620Z" fill="#59616a" />
      {Array.from({length: 40}, (_, i) => <circle key={i} cx={20 + i * 48} cy={540 + (i % 3) * 18} r={14} fill="#3a4048" />)}
      <rect y={600} width={1920} height={480} fill="url(#grass)" />
      {[0, 1, 2, 3, 4].map((i) => <rect key={i} y={600 + i * 100} width={1920} height={50} fill="#000" opacity={0.06} />)}
      <line x1={0} y1={760} x2={1920} y2={740} stroke="#f2f2f2" strokeWidth={8} opacity={0.7} />
      {[[400, 980], [1500, 1000], [900, 1040]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={180} ry={26} fill="#9fb6c0" opacity={0.45} />)}
      {rain && Array.from({length: 90}, (_, i) => {
        const x = (random(`rx${i}`) * 2100 + f * 6) % 2100 - 90, y = (random(`ry${i}`) * 1080 + f * 46) % 1080;
        return <line key={i} x1={x} y1={y} x2={x - 10} y2={y + 40} stroke="#dfe8ee" strokeWidth={3} opacity={0.55} />;
      })}
    </g>
  );
};

// ---------- a dark wooden desk with a sheet of paper (for sketches) ----------
export const Desk: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <g>
    <defs><G id="desk2" stops={[[0, '#3a2419'], [1, '#22140e']]} /></defs>
    <rect width={1920} height={1080} fill="url(#desk2)" />
    {Array.from({length: 9}, (_, i) => <path key={i} d={`M0 ${80 + i * 120} Q960 ${60 + i * 120} 1920 ${90 + i * 120}`} fill="none" stroke="#2c1a12" strokeWidth={4} />)}
    <g transform="translate(960 540) rotate(-3)">
      <rect x={-640} y={-420} width={1280} height={840} fill="#000" opacity={0.3} transform="translate(16 20)" />
      <rect x={-640} y={-420} width={1280} height={840} fill="#f1e8d2" stroke={INK} strokeWidth={SW} />
      {Array.from({length: 18}, (_, i) => <line key={i} x1={-640} x2={640} y1={-380 + i * 46} y2={-380 + i * 46} stroke="#d8ccb0" strokeWidth={2} />)}
      {children}
    </g>
  </g>
);

// ---------- the 1900 map of Germany ----------
export const HZ: [number, number] = [720, 470];
export const Map1900: React.FC = () => (
  <g>
    <defs><G id="desk3" stops={[[0, '#3a2419'], [1, '#22140e']]} /></defs>
    <rect width={1920} height={1080} fill="url(#desk3)" />
    <g transform="translate(160 70) rotate(-2)">
      <rect width={1600} height={940} rx={6} fill="#e9dcb8" stroke={INK} strokeWidth={SW} />
      {[400, 800, 1200].map((x) => <line key={x} x1={x} y1={0} x2={x} y2={940} stroke="#cdbb8f" strokeWidth={3} />)}
      <line x1={0} y1={470} x2={1600} y2={470} stroke="#cdbb8f" strokeWidth={3} />
      <path d="M40 120 Q300 60 520 140 Q760 90 980 160 Q1250 120 1560 200 L1560 900 L40 900Z" fill="#d6cb9c" stroke="#8b7a55" strokeWidth={3} />
      <path d="M300 900 Q330 700 280 560 Q250 420 330 300 Q360 220 300 140" fill="none" stroke="#6f9fb4" strokeWidth={9} />
      <path d="M520 700 Q760 640 980 690 Q1200 740 1420 640 Q1500 600 1560 620" fill="none" stroke="#6f9fb4" strokeWidth={9} />
      <path d="M560 300 Q640 420 700 470 Q760 520 820 540" fill="none" stroke="#6f9fb4" strokeWidth={6} />
      <path d="M1100 150 Q1050 420 1150 900" fill="none" stroke="#b2a174" strokeWidth={3} strokeDasharray="12 10" />
      {[['Köln', 285, 330], ['Mainz', 360, 560], ['Prag', 1060, 360], ['München', 860, 760], ['Wien', 1360, 640]].map(([n, x, y]) => (
        <g key={n as string}><circle cx={x as number} cy={y as number} r={10} fill="#2b2420" /><text x={(x as number) + 18} y={(y as number) + 8} fontFamily="Lora" fontWeight={700} fontSize={34} fill="#2b2420">{n}</text></g>
      ))}
      <circle cx={HZ[0]} cy={HZ[1]} r={10} fill="#2b2420" />
      <text x={HZ[0] - 20} y={HZ[1] - 22} textAnchor="end" fontFamily="Lora" fontWeight={700} fontSize={34} fill="#2b2420">Herzogenaurach</text>
      <text x={960} y={120} fontFamily="Pirata One" fontSize={56} fill="#4a3a2a">Deutsches Reich</text>
      <text x={960} y={160} fontFamily="Lora" fontStyle="italic" fontSize={26} fill="#5a4a36">Karte · 1900</text>
      <g transform="translate(1440 820)" stroke="#4a3a2a" strokeWidth={3} fill="none">
        <circle r={60} /><path d="M0 -80 L12 0 L0 80 L-12 0Z" fill="#c8262c" /><text x={-10} y={-90} fontFamily="Lora" fontSize={28} fill="#4a3a2a" stroke="none">N</text>
      </g>
    </g>
  </g>
);
export const map1900Pt = (x: number, y: number): [number, number] => {
  const a = (-2 * Math.PI) / 180;
  return [160 + x * Math.cos(a) - y * Math.sin(a), 70 + x * Math.sin(a) + y * Math.cos(a)];
};

// ---------- interiors ----------
const Planks: React.FC<{y: number; c: string; line: string}> = ({y, c, line}) => (
  <g>
    <rect y={y} width={1920} height={1080 - y} fill={c} stroke={INK} strokeWidth={SW} />
    {Array.from({length: 9}, (_, i) => <line key={i} x1={-200 + i * 280} y1={y} x2={-500 + i * 360} y2={1080} stroke={line} strokeWidth={4} />)}
  </g>
);
const WoodWall: React.FC<{c?: string; night?: boolean}> = ({c = '#8a6a4a', night}) => (
  <g>
    <rect width={1920} height={780} fill={night ? '#2d2a3a' : c} />
    {Array.from({length: 16}, (_, i) => <line key={i} x1={i * 128} y1={0} x2={i * 128} y2={780} stroke={night ? '#24212e' : '#765a3e'} strokeWidth={6} />)}
  </g>
);

// the shoe factory where the father works
export const Factory: React.FC = () => (
  <g>
    <WoodWall c="#8a7058" />
    {[0, 1, 2].map((i) => <g key={i} stroke={INK} strokeWidth={SW}><rect x={200 + i * 560} y={120} width={300} height={260} fill="#bfd6de" /><line x1={350 + i * 560} y1={120} x2={350 + i * 560} y2={380} strokeWidth={8} /><line x1={200 + i * 560} y1={250} x2={500 + i * 560} y2={250} strokeWidth={8} /></g>)}
    {/* shelves of shoes */}
    {[0, 1].map((r) => <g key={r}><rect x={60} y={470 + r * 130} width={520} height={18} fill="#5a3a24" stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <Shoe key={i} x={120 + i * 125} y={465 + r * 130} s={0.32} kind="work" />)}</g>)}
    {[0, 1].map((r) => <g key={r}><rect x={1340} y={470 + r * 130} width={520} height={18} fill="#5a3a24" stroke={INK} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => <Shoe key={i} x={1400 + i * 125} y={465 + r * 130} s={0.32} kind="work" color={i % 2 ? '#3a2a22' : '#6b4128'} />)}</g>)}
    <Planks y={780} c="#6b4a30" line="#4a3020" />
  </g>
);
export const Bench: React.FC<{x: number; y: number; w?: number}> = ({x, y, w = 700}) => (
  <g stroke={INK} strokeWidth={SW}>
    <rect x={x - w / 2} y={y} width={w} height={40} fill="#8a5a36" />
    <rect x={x - w / 2 + 30} y={y + 40} width={30} height={180} fill="#6b4428" /><rect x={x + w / 2 - 60} y={y + 40} width={30} height={180} fill="#6b4428" />
  </g>
);

// a little hammer that goes tap-tap
export const Hammer: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g transform={`translate(${x} ${y}) rotate(${-30 + Math.abs(Math.sin(t * 9)) * 40})`} stroke={INK} strokeWidth={4}>
    <rect x={-6} y={-120} width={12} height={120} fill="#a5764a" /><rect x={-30} y={-140} width={60} height={30} rx={4} fill="#6a6a70" />
  </g>
);

// the family's parlour around 1900
export const Parlour: React.FC = () => (
  <g>
    <rect width={1920} height={780} fill="#c9b28a" />
    {Array.from({length: 24}, (_, i) => <line key={i} x1={i * 84} y1={0} x2={i * 84} y2={780} stroke="#bba27a" strokeWidth={14} />)}
    <rect y={600} width={1920} height={180} fill="#7a5236" stroke={INK} strokeWidth={SW} />
    <g transform="translate(1320 140)" stroke={INK} strokeWidth={SW}><rect x={-20} y={-20} width={380} height={380} fill="#6a5040" /><rect width={340} height={340} fill="#bfe0ee" /><line x1={170} y1={0} x2={170} y2={340} strokeWidth={8} /><line x1={0} y1={170} x2={340} y2={170} strokeWidth={8} /></g>
    <g transform="translate(320 180)" stroke={INK} strokeWidth={SW}><rect width={220} height={170} fill="#c7a15a" /><rect x={18} y={18} width={184} height={134} fill="#e9e1cc" /><text x={110} y={100} textAnchor="middle" fontFamily="Pirata One" fontSize={40} fill="#5a4a36" stroke="none">Heim</text></g>
    <Planks y={780} c="#8a5f3e" line="#5a3a27" />
  </g>
);

// clockwork on the table: a clock body and its parts, `spread` 0 = assembled, 1 = all over the table
export const Clockwork: React.FC<{spread: number; t: number; table?: boolean}> = ({spread, t, table = true}) => (
  <g stroke={INK} strokeWidth={SW}>
    {table && <rect x={-1000} y={120} width={2000} height={600} fill="#8a5a36" />}
    <circle cx={0} cy={-20} r={150} fill="#c7a15a" /><circle cx={0} cy={-20} r={120} fill="#f3ead2" />
    {spread < 0.5 && <><line x1={0} y1={-20} x2={0} y2={-110} strokeWidth={8} strokeLinecap="round" /><line x1={0} y1={-20} x2={60} y2={10} strokeWidth={8} strokeLinecap="round" /></>}
    {Array.from({length: 9}, (_, i) => {
      const a = (i / 9) * Math.PI * 2, r = 60 + spread * (260 + (i % 3) * 90);
      const x = Math.cos(a) * r * 1.4, y = -20 + Math.sin(a) * r * 0.55 + spread * 160;
      const teeth = 8 + (i % 3) * 2, R = 26 + (i % 3) * 10;
      return <g key={i} transform={`translate(${x} ${y}) rotate(${t * 40 * (i % 2 ? 1 : -1) + i * 20})`}>
        <path d={Array.from({length: teeth}, (_, k) => { const b = (k / teeth) * Math.PI * 2; return `${k ? 'L' : 'M'}${Math.cos(b) * R} ${Math.sin(b) * R} L${Math.cos(b + 0.15) * (R + 10)} ${Math.sin(b + 0.15) * (R + 10)} L${Math.cos(b + Math.PI / teeth) * R} ${Math.sin(b + Math.PI / teeth) * R}`; }).join(' ') + 'Z'} fill="#d8b25a" strokeWidth={3} />
        <circle r={6} fill="#5a4a36" strokeWidth={2} />
      </g>;
    })}
  </g>
);

// bakery shop front
export const BakeryFront: React.FC = () => (
  <g>
    <Town river={false} />
    <g stroke={INK} strokeWidth={SW}>
      <rect x={560} y={300} width={800} height={560} fill="#e9d3b0" />
      <rect x={600} y={330} width={720} height={110} fill="#5a3a24" />
      <text x={960} y={410} textAnchor="middle" fontFamily="Pirata One" fontSize={84} fill="#f3d58a" stroke="none">Bäckerei</text>
      <rect x={620} y={490} width={320} height={260} fill="#f3d58a" /><rect x={1010} y={490} width={160} height={370} fill="#6b4428" />
      {[0, 1, 2].map((i) => <ellipse key={i} cx={690 + i * 90} cy={700} rx={36} ry={22} fill="#c98a4a" strokeWidth={4} />)}
      <path d="M1220 470 q40 -60 80 0 q-40 40 -80 0z" fill="#c98a4a" />
    </g>
  </g>
);
// inside the bakery before sunrise: dark, oven glowing
export const BakeryInside: React.FC = () => {
  const f = useCurrentFrame();
  const fl = 1 + 0.06 * Math.sin(f * 0.7) + 0.04 * Math.sin(f * 1.9);
  return (
    <g>
      <rect width={1920} height={1080} fill="#2b2230" />
      <g stroke={INK} strokeWidth={SW}>
        <rect x={1180} y={180} width={600} height={560} fill="#6a5a58" />
        {Array.from({length: 6}, (_, r) => Array.from({length: 6}, (_, c) => <rect key={`${r}${c}`} x={1180 + c * 100 + (r % 2) * 50} y={180 + r * 93} width={100} height={93} fill="#73625f" strokeWidth={3} />))}
        <path d="M1330 740 L1330 520 Q1480 400 1630 520 L1630 740Z" fill="#1a1012" />
        <path d="M1360 740 L1360 540 Q1480 440 1600 540 L1600 740Z" fill="#ff8a3a" opacity={0.85 * fl} />
        <rect x={180} y={140} width={260} height={300} fill="#1b2a52" /><line x1={310} y1={140} x2={310} y2={440} strokeWidth={8} /><line x1={180} y1={290} x2={440} y2={290} strokeWidth={8} />
      </g>
      <circle cx={260} cy={210} r={26} fill="#f4ecc8" />
      <defs><radialGradient id="oven"><stop offset={0} stopColor="#ffae5a" stopOpacity={0.55} /><stop offset={1} stopColor="#ffae5a" stopOpacity={0} /></radialGradient></defs>
      <circle cx={1480} cy={640} r={700 * fl} fill="url(#oven)" style={{mixBlendMode: 'screen'}} />
      <Planks y={780} c="#3a2a24" line="#2a1d18" />
    </g>
  );
};
export const Dough: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => (
  <g stroke={INK} strokeWidth={SW}>
    <rect x={x - 380} y={y} width={760} height={50} fill="#8a5a36" />
    <rect x={x - 340} y={y + 50} width={30} height={220} fill="#6b4428" /><rect x={x + 310} y={y + 50} width={30} height={220} fill="#6b4428" />
    <ellipse cx={x} cy={y - 26 + Math.sin(t * 8) * 4} rx={150 + Math.sin(t * 8) * 18} ry={44 - Math.sin(t * 8) * 6} fill="#f1e2c0" />
    <ellipse cx={x} cy={y} rx={300} ry={12} fill="#fff" opacity={0.5} stroke="none" />
  </g>
);

// a trench at dusk, no violence: sandbags, mud, a wooden ladder, far flashes
export const Trench: React.FC = () => {
  const f = useCurrentFrame();
  const flash = Math.max(0, Math.sin(f * 0.13) - 0.85) * 4;
  return (
    <g>
      <defs><G id="wsky" stops={[[0, '#1f2432'], [0.7, '#5a4a52'], [1, '#8a6a5a']]} /></defs>
      <rect width={1920} height={1080} fill="url(#wsky)" />
      <ellipse cx={1500} cy={430} rx={300} ry={60} fill="#ffcf8a" opacity={0.35 * flash} />
      <path d="M0 440 Q480 400 960 430 Q1440 460 1920 420 L1920 560 L0 560Z" fill="#3a3330" />
      {Array.from({length: 14}, (_, i) => <ellipse key={i} cx={i * 150} cy={560} rx={90} ry={40} fill="#8a7a5a" stroke={INK} strokeWidth={4} />)}
      {Array.from({length: 13}, (_, i) => <ellipse key={i} cx={75 + i * 150} cy={520} rx={90} ry={40} fill="#7c6c50" stroke={INK} strokeWidth={4} />)}
      <rect y={580} width={1920} height={500} fill="#4a3a2e" />
      {Array.from({length: 20}, (_, i) => <rect key={i} x={i * 100} y={580} width={14} height={500} fill="#3a2d24" />)}
      <g stroke={INK} strokeWidth={5}><line x1={1500} y1={1080} x2={1560} y2={420} /><line x1={1620} y1={1080} x2={1680} y2={420} />{Array.from({length: 7}, (_, i) => <line key={i} x1={1505 + i * 9} y1={1000 - i * 90} x2={1625 + i * 9} y2={1000 - i * 90} />)}</g>
      <rect y={960} width={1920} height={120} fill="#2e241e" />
    </g>
  );
};

// a closed factory gate: no work
export const ClosedGate: React.FC = () => (
  <g>
    <Town river={false} />
    <rect width={1920} height={1080} fill="#4a4a60" opacity={0.35} />
    <g stroke={INK} strokeWidth={SW}>
      <rect x={460} y={260} width={1000} height={600} fill="#9a8a7a" />
      <rect x={560} y={440} width={800} height={420} fill="#4a4040" />
      {Array.from({length: 12}, (_, i) => <line key={i} x1={600 + i * 66} y1={440} x2={600 + i * 66} y2={860} strokeWidth={10} />)}
      <g transform="translate(960 580) rotate(-4)"><rect x={-230} y={-60} width={460} height={120} fill="#f1e8d2" /><text y={22} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={62} fill="#a3262c" stroke="none">KEINE ARBEIT</text></g>
    </g>
  </g>
);

// the laundry room, then the same room as a workshop (k = 0 laundry, 1 workshop)
export const Washroom: React.FC<{k: number; night?: boolean; t?: number}> = ({k, night, t = 0}) => (
  <g>
    <rect width={1920} height={780} fill={night ? '#3a3a4e' : '#d8cdb4'} />
    {Array.from({length: 12}, (_, r) => Array.from({length: 16}, (_, c) => <rect key={`${r}${c}`} x={c * 128 + (r % 2) * 64} y={r * 66} width={128} height={66} fill="none" stroke={night ? '#33334a' : '#c8bc9f'} strokeWidth={3} />))}
    <g transform="translate(1340 120)" stroke={INK} strokeWidth={SW}>
      <rect x={-16} y={-16} width={292} height={262} fill="#6a5040" /><rect width={260} height={230} fill={night ? '#1b2a52' : '#bfe0ee'} />
      <line x1={130} y1={0} x2={130} y2={230} strokeWidth={8} />
      {night && <circle cx={190} cy={70} r={34} fill="#f4ecc8" strokeWidth={0} />}
    </g>
    <Planks y={780} c={night ? '#2e2a2c' : '#8a7a6a'} line={night ? '#1e1a1c' : '#6a5a4a'} />
    {/* laundry */}
    <g opacity={1 - k}>
      <line x1={80} y1={160} x2={1240} y2={200} stroke={INK} strokeWidth={4} />
      {[['#f4f0e6', 160], ['#b8c8d8', 360], ['#f4f0e6', 560], ['#e0b0a0', 760], ['#f4f0e6', 960]].map(([c, x], i) => (
        <path key={i} d={`M${x} ${165 + i * 7} l120 4 l-10 ${150 + (i % 2) * 40 + Math.sin(t * 3 + i) * 8} l-100 0Z`} fill={c as string} stroke={INK} strokeWidth={4} />
      ))}
      <g stroke={INK} strokeWidth={SW}>
        <ellipse cx={520} cy={880} rx={220} ry={50} fill="#9aa0a8" /><path d="M300 880 L340 1020 L700 1020 L740 880" fill="#8a9098" /><ellipse cx={520} cy={880} rx={200} ry={40} fill="#c8dce6" />
        <rect x={900} y={760} width={130} height={220} rx={10} fill="#b8a27a" />{Array.from({length: 8}, (_, i) => <line key={i} x1={915} x2={1015} y1={790 + i * 22} y2={790 + i * 22} strokeWidth={3} />)}
      </g>
    </g>
    {/* workshop */}
    <g opacity={k}>
      <rect x={120} y={200} width={560} height={300} fill="#6b4a30" stroke={INK} strokeWidth={SW} />
      {[[200, 300], [320, 280], [460, 320], [580, 290]].map(([x, y], i) => <g key={i} stroke={INK} strokeWidth={4}><circle cx={x} cy={y - 50} r={8} fill="#2b2420" /><rect x={x - 6} y={y - 40} width={12} height={90} fill={['#a5764a', '#6a6a70', '#a5764a', '#6a6a70'][i]} /></g>)}
      <rect x={140} y={540} width={520} height={18} fill="#5a3a24" stroke={INK} strokeWidth={4} />
      {[0, 1, 2].map((i) => <Shoe key={i} x={220 + i * 170} y={535} s={0.36} kind="work" />)}
      <g stroke={INK} strokeWidth={SW}>
        <rect x={1460} y={560} width={300} height={220} fill="#5a5a60" /><circle cx={1610} cy={520} r={70} fill="#4a4a50" /><rect x={1600} y={420} width={20} height={150} fill="#3a3a40" />
      </g>
    </g>
  </g>
);

// a crumpled newspaper headline
export const Headline: React.FC<{title: string; sub: string; date: string}> = ({title, sub, date}) => (
  <g>
    <rect width={1920} height={1080} fill="#2a1a12" />
    <g transform="translate(960 560) rotate(-2)">
      <rect x={-560} y={-470} width={1120} height={940} fill="#ece3cc" stroke={INK} strokeWidth={SW} />
      <text y={-370} textAnchor="middle" fontFamily="Pirata One" fontSize={86} fill="#2a2420">Fränkischer Kurier</text>
      <text y={-320} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={30} fill="#5a4a36">{date}</text>
      <line x1={-500} x2={500} y1={-295} y2={-295} stroke="#2a2420" strokeWidth={5} />
      <text y={-130} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={200} fill="#1f1a1d">{title}</text>
      <text y={-40} textAnchor="middle" fontFamily="Lora" fontWeight={700} fontSize={48} fill="#2a2420">{sub}</text>
      {Array.from({length: 9}, (_, i) => <line key={i} x1={-500} x2={-30} y1={40 + i * 42} y2={40 + i * 42} stroke="#8c826d" strokeWidth={9} />)}
      {Array.from({length: 9}, (_, i) => <line key={i} x1={30} x2={500} y1={40 + i * 42} y2={40 + i * 42} stroke="#8c826d" strokeWidth={9} />)}
    </g>
  </g>
);

// thought bubble
export const Thought: React.FC<{x: number; y: number; r?: number; scale?: number; children?: React.ReactNode}> = ({x, y, r = 170, scale = 1, children}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <circle cx={-r * 0.9} cy={r * 1.25} r={18} fill="#fff" stroke={INK} strokeWidth={4} />
    <circle cx={-r * 0.6} cy={r * 0.95} r={30} fill="#fff" stroke={INK} strokeWidth={4} />
    <path d={`M${-r} 0 ${Array.from({length: 10}, (_, i) => { const a = (i / 10) * Math.PI * 2 + Math.PI, b = ((i + 1) / 10) * Math.PI * 2 + Math.PI; return `Q${Math.cos((a + b) / 2) * r * 1.35} ${Math.sin((a + b) / 2) * r * 0.95} ${Math.cos(b) * r} ${Math.sin(b) * r * 0.72}`; }).join(' ')}Z`} fill="#fff" stroke={INK} strokeWidth={5} />
    {children}
  </g>
);

// a light bulb idea
export const Bulb: React.FC<{x: number; y: number; scale: number}> = ({x, y, scale}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={INK} strokeWidth={5}>
    <circle r={120} fill="#ffe27a" opacity={0.35} stroke="none" />
    <path d="M-40 30 Q-70 -10 -60 -50 Q-40 -100 0 -100 Q40 -100 60 -50 Q70 -10 40 30Z" fill="#ffe27a" />
    <rect x={-30} y={30} width={60} height={34} fill="#9a9aa0" />
    {[0, 1, 2, 3, 4].map((i) => { const a = -Math.PI / 2 + (i - 2) * 0.55; return <line key={i} x1={Math.cos(a) * 120} y1={-40 + Math.sin(a) * 120} x2={Math.cos(a) * 160} y2={-40 + Math.sin(a) * 160} strokeWidth={7} strokeLinecap="round" />; })}
  </g>
);
