// Sets and props for Part 2 (Gebrüder Dassler, 1924-1936).
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {INK, InkStamp, SW} from './art';
import {Shoe, Town} from './sets2';

const G: React.FC<{id: string; stops: [number, string][]; x2?: number; y2?: number}> = ({id, stops, x2 = 0, y2 = 1}) => (
  <linearGradient id={id} x1={0} y1={0} x2={x2} y2={y2}>{stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}</linearGradient>
);

// the family house with the new company sign (k = 0..1 the sign slides down)
export const FactoryFront: React.FC<{k: number}> = ({k}) => (
  <g>
    <Town river={false} />
    <g stroke={INK} strokeWidth={SW}>
      <rect x={460} y={330} width={1000} height={530} fill="#efe4cc" />
      <path d="M430 340 L960 120 L1490 340Z" fill="#9b4a36" />
      <g stroke="#4a2e1f" strokeWidth={9}><line x1={460} y1={600} x2={1460} y2={600} />{[560, 760, 1160, 1360].map((x) => <line key={x} x1={x} y1={330} x2={x} y2={600} />)}</g>
      {[520, 1220].map((x) => <rect key={x} x={x} y={640} width={180} height={150} fill="#5d7a8c" />)}
      <rect x={880} y={640} width={160} height={220} fill="#6b4428" />
    </g>
    <g transform={`translate(960 ${-200 + 680 * k})`} stroke={INK} strokeWidth={SW}>
      <line x1={-300} y1={-300} x2={-300} y2={-40} strokeWidth={4} /><line x1={300} y1={-300} x2={300} y2={-40} strokeWidth={4} />
      <rect x={-470} y={-50} width={940} height={130} rx={8} fill="#2f3a5a" />
      <text y={8} textAnchor="middle" fontFamily="Pirata One" fontSize={58} fill="#f1e8d4" stroke="none">Gebrüder Dassler</text>
      <text y={58} textAnchor="middle" fontFamily="Oswald" fontWeight={600} letterSpacing={6} fontSize={32} fill="#d8b25a" stroke="none">SPORTSCHUHFABRIK</text>
    </g>
  </g>
);

// the company registration paper with a stamp
export const Register: React.FC<{stamp: number}> = ({stamp}) => (
  <g>
    <rect width={1920} height={1080} fill="#2a1a12" />
    <g transform="translate(960 560) rotate(-2)">
      <rect x={-520} y={-470} width={1040} height={940} fill="#ece3cc" stroke={INK} strokeWidth={SW} />
      <text y={-370} textAnchor="middle" fontFamily="Pirata One" fontSize={78} fill="#2a2420">Handelsregister</text>
      <text y={-315} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={32} fill="#5a4a36">Amtsgericht · Franken</text>
      <line x1={-460} x2={460} y1={-285} y2={-285} stroke="#2a2420" strokeWidth={4} />
      <text x={-440} y={-200} fontFamily="Lora" fontSize={36} fill="#2a2420">Firma:</text>
      <text x={-440} y={-140} fontFamily="Lora" fontWeight={700} fontSize={46} fill="#2a2420">Gebrüder Dassler</text>
      <text x={-440} y={-85} fontFamily="Lora" fontWeight={700} fontSize={46} fill="#2a2420">Sportschuhfabrik</text>
      <text x={-440} y={0} fontFamily="Lora" fontSize={36} fill="#2a2420">Sitz: Herzogenaurach</text>
      <text x={-440} y={60} fontFamily="Lora" fontSize={36} fill="#2a2420">Inhaber: Adolf und Rudolf Dassler</text>
      {Array.from({length: 4}, (_, i) => <line key={i} x1={-440} x2={440} y1={130 + i * 44} y2={130 + i * 44} stroke="#8c826d" strokeWidth={8} />)}
      {stamp > 0.01 && <g transform={`translate(230 330) rotate(-12) scale(${2.2 - 1.2 * stamp})`} opacity={Math.min(1, stamp * 1.5)}><InkStamp seed={5}>
        <rect x={-190} y={-62} width={380} height={124} rx={10} fill="none" stroke="#c8262c" strokeWidth={8} />
        <text y={-8} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={50} fill="#c8262c">1. JULI 1924</text>
        <text y={40} textAnchor="middle" fontFamily="Oswald" fontWeight={600} fontSize={30} fill="#c8262c">EINGETRAGEN</text>
      </InkStamp></g>}
    </g>
  </g>
);

// a sole seen from below, with spike positions and marker notes
export const SolePlan: React.FC<{k: number}> = ({k}) => (
  <g>
    <path d="M-420 0 C-420 -110 -200 -150 0 -140 C250 -130 430 -90 430 0 C430 90 250 130 0 140 C-200 150 -420 110 -420 0Z" fill="#f1ede2" stroke={INK} strokeWidth={SW} />
    {[[-300, -40], [-300, 40], [180, -80], [300, -40], [300, 40], [180, 80]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={20} fill="#9a9aa0" stroke={INK} strokeWidth={4} opacity={k > 0.66 && i > 2 ? 0.25 : 1} />)}
    {k > 0.66 && [[120, -100], [240, -20], [120, 100]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={20} fill="#d0262b" stroke={INK} strokeWidth={4} />)}
    {k > 0.66 && <path d="M300 -40 Q280 -90 240 -20" fill="none" stroke="#d0262b" strokeWidth={6} strokeDasharray="10 8" />}
  </g>
);
export const Feather: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-30)`} stroke={INK} strokeWidth={4}>
    <path d="M0 -110 Q60 -40 10 100 Q-50 -10 0 -110Z" fill="#f4f0e6" /><line x1={0} y1={-100} x2={6} y2={120} />
  </g>
);

// a 1920s car
export const Car: React.FC<{x: number; y: number; s?: number; t?: number; children?: React.ReactNode}> = ({x, y, s = 1, t = 0, children}) => (
  <g transform={`translate(${x} ${y + Math.abs(Math.sin(t * 14)) * -4}) scale(${s})`} stroke={INK} strokeWidth={SW}>
    {children}
    <path d="M-220 -30 L-200 -110 L-60 -110 L-30 -170 L110 -170 L140 -110 L230 -100 L240 -30Z" fill="#2f3a5a" />
    <rect x={-20} y={-160} width={110} height={50} fill="#bfd6de" />
    {[-140, 150].map((cx) => <g key={cx} transform={`translate(${cx} -20) rotate(${t * 400})`}><circle r={52} fill="#1f1c1f" /><circle r={22} fill="#c7a15a" /><line x1={-22} y1={0} x2={22} y2={0} strokeWidth={4} /></g>)}
    <circle cx={232} cy={-80} r={14} fill="#ffe27a" />
  </g>
);

// a suitcase full of shoes (open = 0..1)
export const Suitcase: React.FC<{x: number; y: number; s?: number; open?: number}> = ({x, y, s = 1, open = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={SW}>
    <rect x={-150} y={-110} width={300} height={110} rx={12} fill="#8a5a36" />
    {open > 0.05 && <>{[-90, 0, 90].map((sx, i) => <Shoe key={i} x={sx} y={-60} s={0.22} kind="spike" />)}</>}
    {open < 0.5 ? <g><rect x={-150} y={-200} width={300} height={90} rx={12} fill="#9a6a40" /><rect x={-30} y={-222} width={60} height={22} rx={8} fill="none" strokeWidth={8} /></g> : <rect x={-150} y={-128} width={300} height={20} rx={6} fill="#6e4a2c" />}
  </g>
);

// Germany 1933: dark clouds over a government building (no symbols)
export const DarkTimes: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <g>
      <defs><G id="dsky" stops={[[0, '#1d1a22'], [1, '#4a4048']]} /></defs>
      <rect width={1920} height={1080} fill="url(#dsky)" />
      {Array.from({length: 7}, (_, i) => <ellipse key={i} cx={((i * 330 + f * 1.4) % 2300) - 200} cy={140 + (i % 3) * 60} rx={260} ry={70} fill="#2b2730" />)}
      <g stroke={INK} strokeWidth={SW} fill="#6a6268">
        <rect x={360} y={420} width={1200} height={480} />
        <path d="M320 430 L960 300 L1600 430Z" fill="#5a5258" />
        {Array.from({length: 10}, (_, i) => <rect key={i} x={420 + i * 112} y={500} width={50} height={400} fill="#7a7278" />)}
        <path d="M760 300 Q960 150 1160 300Z" fill="#5a5258" />
        <rect y={900} width={1920} height={180} fill="#3a3438" />
      </g>
      <rect width={1920} height={1080} fill="#4a3a20" opacity={0.25} style={{mixBlendMode: 'multiply'}} />
    </g>
  );
};
// a membership card (plain, no emblem)
export const Card: React.FC<{name: string; x: number; y: number; rot: number}> = ({name, x, y, rot}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} stroke={INK} strokeWidth={4}>
    <rect x={-300} y={-180} width={600} height={360} rx={10} fill="#d8cba8" />
    <text y={-110} textAnchor="middle" fontFamily="Pirata One" fontSize={52} fill="#2a2420" stroke="none">Mitgliedskarte</text>
    <text y={-60} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={28} fill="#4a3a2a" stroke="none">Partei · 1933</text>
    <rect x={-250} y={-20} width={150} height={170} fill="#b8ab88" />
    <text x={-70} y={30} fontFamily="Lora" fontWeight={700} fontSize={36} fill="#2a2420" stroke="none">{name}</text>
    {[0, 1, 2].map((i) => <line key={i} x1={-70} x2={250} y1={80 + i * 34} y2={80 + i * 34} stroke="#8c826d" strokeWidth={6} />)}
  </g>
);

// Berlin 1936 stadium
export const Stadium: React.FC<{t: number; banner?: boolean}> = ({t, banner = true}) => (
  <g>
    <defs><G id="ssky" stops={[[0, '#7fb2d6'], [1, '#e6eef0']]} /></defs>
    <rect width={1920} height={1080} fill="url(#ssky)" />
    <path d="M0 560 Q960 300 1920 560 L1920 760 L0 760Z" fill="#b8ad98" stroke={INK} strokeWidth={SW} />
    {Array.from({length: 9}, (_, r) => <path key={r} d={`M0 ${580 + r * 20} Q960 ${330 + r * 24} 1920 ${580 + r * 20}`} fill="none" stroke={r % 2 ? '#9a8f7a' : '#a89d88'} strokeWidth={14} />)}
    {Array.from({length: 120}, (_, i) => { const x = random(`ax${i}`) * 1920, yy = 560 - Math.sin((x / 1920) * Math.PI) * 220 + random(`ay${i}`) * 170; return <circle key={i} cx={x} cy={yy + Math.sin(t * 8 + i) * 2} r={7} fill={['#d0262b', '#2f6bd0', '#f1e8d4', '#3a3a40', '#d8b25a'][i % 5]} />; })}
    {[260, 620, 1300, 1660].map((x, i) => <g key={x}><line x1={x} y1={300} x2={x} y2={120} stroke={INK} strokeWidth={6} /><path d={`M${x} 120 l${110 + Math.sin(t * 4 + i) * 8} 20 l${-110 - Math.sin(t * 4 + i) * 8} 20Z`} fill={['#2f6bd0', '#f1e8d4', '#3f7a3a', '#d8b25a'][i]} stroke={INK} strokeWidth={4} /></g>)}
    <rect y={760} width={1920} height={320} fill="#b0533a" />
    {Array.from({length: 6}, (_, i) => <line key={i} x1={-100} y1={790 + i * 50} x2={2020} y2={790 + i * 50} stroke="#f4efe4" strokeWidth={5} />)}
    {banner && <g transform="translate(960 250)" stroke={INK} strokeWidth={4}><rect x={-220} y={-50} width={440} height={100} rx={6} fill="#f1e8d4" /><text y={20} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={60} fill="#2a2420" stroke="none">BERLIN 1936</text></g>}
  </g>
);
// a running track close up with speed lines
export const Track: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect width={1920} height={1080} fill="#b0533a" />
    {Array.from({length: 8}, (_, i) => <line key={i} x1={0} y1={200 + i * 120} x2={1920} y2={200 + i * 120} stroke="#f4efe4" strokeWidth={6} />)}
    {Array.from({length: 14}, (_, i) => { const x = ((random(`sx${i}`) * 2400 - t * 2600) % 2400 + 2400) % 2400 - 200; return <line key={i} x1={x} y1={150 + random(`sy${i}`) * 800} x2={x + 260} y2={150 + random(`sy${i}`) * 800} stroke="#fff" strokeWidth={6} opacity={0.5} strokeLinecap="round" />; })}
  </g>
);
export const VillageGate: React.FC = () => (
  <g>
    <defs><G id="vsky" stops={[[0, '#8fbcd4'], [1, '#e9dfc4']]} /></defs>
    <rect width={1920} height={1080} fill="url(#vsky)" />
    {[200, 700, 1300].map((x, i) => <g key={x} stroke={INK} strokeWidth={SW}><rect x={x} y={420 + (i % 2) * 30} width={420} height={400} fill="#efe4cc" /><path d={`M${x - 20} ${430 + (i % 2) * 30} L${x + 210} ${330 + (i % 2) * 30} L${x + 440} ${430 + (i % 2) * 30}Z`} fill="#8e3f32" />{[0, 1, 2].map((w) => <rect key={w} x={x + 40 + w * 130} y={520 + (i % 2) * 30} width={80} height={90} fill="#5d7a8c" strokeWidth={4} />)}</g>)}
    <rect y={820} width={1920} height={260} fill="#8a9a6a" stroke={INK} strokeWidth={SW} />
    <path d="M760 1080 L900 820 L1020 820 L1160 1080Z" fill="#c8b890" />
    <g transform="translate(960 300)" stroke={INK} strokeWidth={4}><rect x={-330} y={-56} width={660} height={112} rx={6} fill="#f1e8d4" /><text y={20} textAnchor="middle" fontFamily="Pirata One" fontSize={64} fill="#2a2420" stroke="none">Olympisches Dorf</text></g>
  </g>
);
export const Medal: React.FC<{x: number; y: number; s: number}> = ({x, y, s}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5}>
    <path d="M-40 -170 L0 -60 L40 -170" fill="none" stroke="#2f6bd0" strokeWidth={22} />
    <circle r={70} fill="#e2b93b" /><circle r={48} fill="none" stroke="#b8902a" strokeWidth={6} />
    <text y={20} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={54} fill="#8a6a1a" stroke="none">1</text>
  </g>
);
export const Podium: React.FC = () => (
  <g stroke={INK} strokeWidth={SW}>
    <rect x={760} y={760} width={400} height={320} fill="#f1e8d4" /><text x={960} y={900} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={110} fill="#2a2420" stroke="none">1</text>
    <rect x={380} y={860} width={380} height={220} fill="#e2dccb" /><rect x={1160} y={900} width={380} height={180} fill="#e2dccb" />
  </g>
);

// world map with shoes flying out from Franconia
export const World: React.FC<{k: number}> = ({k}) => {
  const src: [number, number] = [1000, 360];
  const dst: [number, number][] = [[420, 380], [560, 700], [1560, 420], [1400, 720], [1180, 560], [1700, 300]];
  return (
    <g>
      <rect width={1920} height={1080} fill="#6f9fb4" />
      {Array.from({length: 9}, (_, i) => <line key={i} x1={0} y1={i * 135} x2={1920} y2={i * 135} stroke="#86b0c2" strokeWidth={3} />)}
      <g fill="#d6cb9c" stroke={INK} strokeWidth={SW}>
        <path d="M180 220 Q380 120 620 220 Q660 380 520 460 Q420 520 380 460 Q240 400 180 220Z" />
        <path d="M440 560 Q560 520 640 600 Q620 820 520 940 Q440 800 440 560Z" />
        <path d="M880 220 Q1000 160 1120 230 Q1080 330 1000 380 Q900 360 880 220Z" />
        <path d="M940 420 Q1080 400 1140 500 Q1120 720 1020 800 Q920 640 940 420Z" />
        <path d="M1150 200 Q1500 120 1760 240 Q1720 420 1500 460 Q1300 420 1150 200Z" />
        <path d="M1460 680 Q1600 640 1700 720 Q1640 800 1500 790Z" />
      </g>
      <circle cx={src[0]} cy={src[1]} r={16} fill="#d0262b" stroke={INK} strokeWidth={4} />
      {dst.map(([x, y], i) => {
        const q = Math.min(1, Math.max(0, k * 1.4 - i * 0.08));
        const mx = (src[0] + x) / 2, my = Math.min(src[1], y) - 160;
        const px = (1 - q) ** 2 * src[0] + 2 * (1 - q) * q * mx + q * q * x, py = (1 - q) ** 2 * src[1] + 2 * (1 - q) * q * my + q * q * y;
        return <g key={i}><path d={`M${src[0]} ${src[1]} Q${mx} ${my} ${x} ${y}`} fill="none" stroke="#d0262b" strokeWidth={5} strokeDasharray="14 10" pathLength={1} style={{strokeDasharray: `${q} 1`}} />
          {q > 0.02 && <Shoe x={px} y={py} s={0.2} kind="spike" />}</g>;
      })}
    </g>
  );
};
