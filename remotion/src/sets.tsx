// Backgrounds: each one is a full 1920x1080 SVG layer, flat colours, soft gradients, clean outlines.
import React from 'react';
import {random, useCurrentFrame} from 'remotion';
import {INK, SW} from './art';

const Grad: React.FC<{id: string; stops: [number, string][]; x2?: number; y2?: number}> = ({id, stops, x2 = 0, y2 = 1}) => (
  <linearGradient id={id} x1={0} y1={0} x2={x2} y2={y2}>
    {stops.map(([o, c]) => <stop key={o} offset={o} stopColor={c} />)}
  </linearGradient>
);

// a soft vignette and grain over every scene, like the reference's moody look
export const Vignette: React.FC<{strength?: number}> = ({strength = 0.55}) => (
  <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
    <defs>
      <radialGradient id="vig" cx="50%" cy="50%" r="75%">
        <stop offset="55%" stopColor="#000" stopOpacity={0} />
        <stop offset="100%" stopColor="#000" stopOpacity={strength} />
      </radialGradient>
      <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={4} /><feColorMatrix type="saturate" values="0" /></filter>
    </defs>
    <rect width={1920} height={1080} fill="url(#vig)" />
    <rect width={1920} height={1080} filter="url(#grain)" opacity={0.06} />
  </svg>
);

// ---------- sunset over Vienna (hook) ----------
export const SunsetVienna: React.FC = () => (
  <g>
    <defs><Grad id="sky1" stops={[[0, '#3b2f5c'], [0.45, '#a8566a'], [0.75, '#e8925e'], [1, '#f5c27a']]} /></defs>
    <rect width={1920} height={1080} fill="url(#sky1)" />
    <circle cx={1450} cy={760} r={120} fill="#ffd894" opacity={0.85} />
    {[[200, 220, 260], [900, 160, 320], [1500, 300, 240]].map(([x, y, w], i) => (
      <g key={i} fill="#c97a7f" opacity={0.55}><ellipse cx={x} cy={y} rx={w} ry={34} /><ellipse cx={x + 60} cy={y - 22} rx={w * 0.5} ry={30} /></g>
    ))}
    {/* rooftops and a cathedral spire */}
    <path d="M0 900 L0 760 L80 760 L80 700 L160 650 L240 700 L240 760 L330 760 L330 720 L420 720 L420 680 L470 640 L520 680 L520 760 L640 760 L640 700 L700 700 L700 560 L720 420 L740 560 L740 700 L800 700 L800 760 L980 760 L980 690 L1080 630 L1180 690 L1180 760 L1290 760 L1290 710 L1380 710 L1380 760 L1520 760 L1520 680 L1600 640 L1680 680 L1680 760 L1920 760 L1920 900Z" fill="#3a2c45" stroke={INK} strokeWidth={4} />
    {Array.from({length: 26}, (_, i) => (
      <rect key={i} x={40 + i * 72 + random('w' + i) * 20} y={720 + random('v' + i) * 60} width={14} height={20} fill="#f3c46b" opacity={random('o' + i) > 0.4 ? 0.85 : 0} />
    ))}
    <rect y={900} width={1920} height={180} fill="#2b2134" />
  </g>
);

// ---------- old paper map on a dark desk ----------
export const MapDesk: React.FC = () => (
  <g>
    <defs><Grad id="desk" stops={[[0, '#3a2419'], [1, '#22140e']]} /></defs>
    <rect width={1920} height={1080} fill="url(#desk)" />
    <g transform="translate(160 70) rotate(-2)">
      <rect width={1600} height={940} rx={6} fill="#e9dcb8" stroke={INK} strokeWidth={SW} />
      {[400, 800, 1200].map((x) => <line key={x} x1={x} y1={0} x2={x} y2={940} stroke="#cdbb8f" strokeWidth={3} />)}
      <line x1={0} y1={470} x2={1600} y2={470} stroke="#cdbb8f" strokeWidth={3} />
      {/* land shapes */}
      <path d="M40 120 Q300 60 520 140 Q760 90 980 160 Q1250 120 1560 200 L1560 900 L40 900Z" fill="#d6cb9c" stroke="#8b7a55" strokeWidth={3} />
      <path d="M40 120 Q200 100 300 40 L40 30Z" fill="#a9c3c4" stroke="#8b7a55" strokeWidth={3} />
      {/* rivers: Rhine and Danube */}
      <path d="M300 900 Q330 700 280 560 Q250 420 330 300 Q360 220 300 140" fill="none" stroke="#6f9fb4" strokeWidth={9} />
      <path d="M520 700 Q760 640 980 690 Q1200 740 1420 640 Q1500 600 1560 620" fill="none" stroke="#6f9fb4" strokeWidth={9} />
      {/* faint region borders */}
      <path d="M600 160 Q620 400 560 900 M1100 150 Q1050 420 1150 900" fill="none" stroke="#b2a174" strokeWidth={3} strokeDasharray="12 10" />
      {/* cities */}
      {[['Köln', 285, 330], ['Bonn', 300, 395], ['Mainz', 360, 560], ['Prag', 1060, 360], ['München', 860, 760], ['Wien', 1360, 640]].map(([n, x, y]) => (
        <g key={n as string}>
          <circle cx={x as number} cy={y as number} r={10} fill="#2b2420" />
          <text x={(x as number) + 18} y={(y as number) + 8} fontFamily="Lora" fontWeight={700} fontSize={34} fill="#2b2420">{n}</text>
        </g>
      ))}
      <text x={960} y={120} fontFamily="Pirata One" fontSize={56} fill="#4a3a2a">Heiliges Römisches Reich</text>
      <text x={960} y={160} fontFamily="Lora" fontStyle="italic" fontSize={26} fill="#5a4a36">Karte der Länder · 1770</text>
      {/* compass */}
      <g transform="translate(1440 820)" stroke="#4a3a2a" strokeWidth={3} fill="none">
        <circle r={60} /><path d="M0 -80 L12 0 L0 80 L-12 0Z" fill="#c8262c" /><text x={-10} y={-90} fontFamily="Lora" fontSize={28} fill="#4a3a2a" stroke="none">N</text>
      </g>
    </g>
  </g>
);

// map coordinates of cities in screen space (map is at translate(160 70) rotate(-2))
export const mapPt = (x: number, y: number): [number, number] => {
  const a = (-2 * Math.PI) / 180;
  return [160 + x * Math.cos(a) - y * Math.sin(a), 70 + x * Math.sin(a) + y * Math.cos(a)];
};

// ---------- 18th century room (Bonngasse) ----------
export const Room: React.FC<{night?: boolean; dim?: boolean}> = ({night, dim}) => {
  const wall = night ? '#263049' : dim ? '#4c5a45' : '#6f8a63';
  const pat = night ? '#2d3853' : dim ? '#556450' : '#7c9870';
  return (
    <g>
      <defs>
        <pattern id={`damask${night}${dim}`} width={120} height={140} patternUnits="userSpaceOnUse">
          <rect width={120} height={140} fill={wall} />
          <path d="M60 20 q22 30 0 60 q-22 -30 0 -60z M60 80 q14 20 0 40 q-14 -20 0 -40z" fill={pat} />
          <circle cx={0} cy={70} r={8} fill={pat} /><circle cx={120} cy={70} r={8} fill={pat} />
        </pattern>
        <Grad id={`floor${night}`} stops={[[0, night ? '#2b2224' : '#8a5f3e'], [1, night ? '#1c1517' : '#6b4630']]} />
      </defs>
      <rect width={1920} height={760} fill={`url(#damask${night}${dim})`} />
      <rect y={600} width={1920} height={160} fill={night ? '#2a2226' : '#7a5236'} stroke={INK} strokeWidth={SW} />
      {Array.from({length: 12}, (_, i) => <rect key={i} x={20 + i * 160} y={625} width={130} height={110} rx={6} fill="none" stroke={night ? '#3a3035' : '#8f6444'} strokeWidth={4} />)}
      <rect y={760} width={1920} height={320} fill={`url(#floor${night})`} stroke={INK} strokeWidth={SW} />
      {Array.from({length: 9}, (_, i) => <line key={i} x1={-200 + i * 280} y1={760} x2={-500 + i * 360} y2={1080} stroke={night ? '#140f11' : '#5a3a27'} strokeWidth={4} />)}
      {/* window */}
      <g transform="translate(1250 150)">
        <rect x={-30} y={-20} width={420} height={420} fill={night ? '#1a1f33' : '#6a5040'} stroke={INK} strokeWidth={SW} />
        <rect width={360} height={380} fill={night ? '#1d2a4d' : '#bfe0ee'} stroke={INK} strokeWidth={SW} />
        {night ? <g><circle cx={250} cy={110} r={46} fill="#f4ecc8" /><circle cx={272} cy={96} r={40} fill="#1d2a4d" /></g>
          : <g><ellipse cx={120} cy={110} rx={90} ry={24} fill="#fff" opacity={0.8} /><path d="M0 300 L80 240 L150 280 L230 220 L360 290 L360 380 L0 380Z" fill="#b9a596" /></g>}
        {[120, 240].map((x) => <line key={x} x1={x} y1={0} x2={x} y2={380} stroke={INK} strokeWidth={8} />)}
        {[127, 254].map((y) => <line key={y} x1={0} y1={y} x2={360} y2={y} stroke={INK} strokeWidth={8} />)}
        <path d="M-60 -40 Q-20 200 -70 460 L-10 460 Q20 200 -10 -40Z" fill="#9c3b3b" stroke={INK} strokeWidth={SW} />
        <path d="M420 -40 Q380 200 430 460 L370 460 Q340 200 370 -40Z" fill="#9c3b3b" stroke={INK} strokeWidth={SW} />
      </g>
      {/* picture frames */}
      <g transform="translate(300 160)" stroke={INK} strokeWidth={SW}>
        <rect width={200} height={240} fill="#c7a15a" /><rect x={22} y={22} width={156} height={196} fill={night ? '#3c3a3a' : '#7d6a58'} />
        <ellipse cx={100} cy={100} rx={40} ry={50} fill={night ? '#4b4545' : '#a68f78'} /><path d="M40 218 Q100 140 160 218" fill={night ? '#4b4545' : '#a68f78'} />
      </g>
      <g transform="translate(560 220)" stroke={INK} strokeWidth={SW}>
        <rect width={150} height={120} fill="#c7a15a" /><rect x={16} y={16} width={118} height={88} fill={night ? '#30393d' : '#7f9aa3'} />
        <path d="M16 104 L60 60 L90 84 L134 50 L134 104Z" fill={night ? '#3a4a3c' : '#5f7d57'} strokeWidth={3} />
      </g>
      {/* a cupboard */}
      <g transform="translate(60 380)" stroke={INK} strokeWidth={SW}>
        <rect width={200} height={420} fill={night ? '#3a2a24' : '#7a4f33'} />
        <rect x={20} y={30} width={70} height={360} fill="none" /><rect x={110} y={30} width={70} height={360} fill="none" />
        <circle cx={90} cy={220} r={6} fill="#c7a15a" /><circle cx={110} cy={220} r={6} fill="#c7a15a" />
      </g>
      {/* wall clock */}
      <g transform="translate(1000 250)" stroke={INK} strokeWidth={SW}>
        <rect x={-50} y={-70} width={100} height={260} rx={10} fill={night ? '#3a2a24' : '#7a4f33'} />
        <circle r={44} fill="#f3ead2" />
      </g>
      <WindowLight night={night} dim={dim} />
    </g>
  );
};

// the beam through the window and the bright patch it leaves on the floor
const WindowLight: React.FC<{night?: boolean; dim?: boolean}> = ({night, dim}) => {
  const f = useCurrentFrame();
  const c = night ? '#9fb8ff' : '#fff1c9';
  const a = (night ? 0.16 : dim ? 0.12 : 0.22) * (1 + 0.06 * Math.sin(f / 23));
  return (
    <g pointerEvents="none" style={{mixBlendMode: 'screen'}}>
      <defs>
        <linearGradient id={`beam${night}${dim}`} x1={1} y1={0} x2={0} y2={1}>
          <stop offset={0} stopColor={c} stopOpacity={a * 1.6} /><stop offset={1} stopColor={c} stopOpacity={0} />
        </linearGradient>
        <radialGradient id={`patch${night}${dim}`}><stop offset={0} stopColor={c} stopOpacity={a * 1.8} /><stop offset={1} stopColor={c} stopOpacity={0} /></radialGradient>
      </defs>
      <path d="M1250 150 L1610 150 L1360 1000 L620 1000Z" fill={`url(#beam${night}${dim})`} />
      <ellipse cx={1000} cy={930} rx={420} ry={90} fill={`url(#patch${night}${dim})`} />
    </g>
  );
};
// a flickering candle glow
export const Candle: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 240}) => {
  const f = useCurrentFrame();
  const fl = 1 + 0.08 * Math.sin(f * 0.9) + 0.05 * Math.sin(f * 2.3 + 1);
  return (
    <g pointerEvents="none">
      <defs><radialGradient id="cgl"><stop offset={0} stopColor="#ffcf73" stopOpacity={0.55} /><stop offset={0.4} stopColor="#ffb54a" stopOpacity={0.18} /><stop offset={1} stopColor="#ffb54a" stopOpacity={0} /></radialGradient></defs>
      <circle cx={x} cy={y} r={r * fl} fill="url(#cgl)" style={{mixBlendMode: 'screen'}} />
      <ellipse cx={x} cy={y} rx={10 * fl} ry={18 * fl} fill="#ffd36b" />
      <ellipse cx={x} cy={y + 4} rx={4} ry={8} fill="#fff6d8" />
    </g>
  );
};
// slow dust specks floating in the light
export const Dust: React.FC<{n?: number; color?: string}> = ({n = 26, color = '#fff3d6'}) => {
  const t = useCurrentFrame() / 30;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      {Array.from({length: n}, (_, i) => {
        const x = (random(`dx${i}`) * 1920 + t * (8 + random(`dv${i}`) * 14) + Math.sin(t * 0.7 + i) * 18) % 1920;
        const y = (random(`dy${i}`) * 1080 - t * (6 + random(`dw${i}`) * 10) + 2160) % 1080;
        const r = 1.5 + random(`dr${i}`) * 3;
        return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={0.18 + 0.3 * Math.abs(Math.sin(t * 1.3 + i))} />;
      })}
    </svg>
  );
};

export const ClockHands: React.FC<{h: number; m: number}> = ({h, m}) => (
  <g transform="translate(1000 250)" stroke={INK} strokeLinecap="round">
    <line x1={0} y1={0} x2={Math.sin((h / 12) * 2 * Math.PI) * 22} y2={-Math.cos((h / 12) * 2 * Math.PI) * 22} strokeWidth={6} />
    <line x1={0} y1={0} x2={Math.sin((m / 60) * 2 * Math.PI) * 34} y2={-Math.cos((m / 60) * 2 * Math.PI) * 34} strokeWidth={4} />
    <circle r={5} fill={INK} />
  </g>
);

export const Crib: React.FC<{x: number; y: number; front?: boolean}> = ({x, y, front}) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={SW}>
    {!front && <>
      <rect x={-230} y={-260} width={460} height={250} fill="#d9b27a" />
      <rect x={-250} y={-300} width={30} height={300} rx={8} fill="#c49a62" /><rect x={220} y={-300} width={30} height={300} rx={8} fill="#c49a62" />
      <rect x={-215} y={-110} width={430} height={60} fill="#efe6d2" />
    </>}
    {front && <>
      {Array.from({length: 11}, (_, i) => <rect key={i} x={-215 + i * 40} y={-200} width={18} height={180} fill="#e0bd86" />)}
      <rect x={-240} y={-220} width={480} height={30} rx={8} fill="#c49a62" />
      <rect x={-240} y={-40} width={480} height={30} rx={6} fill="#c49a62" />
      <rect x={-250} y={-300} width={30} height={300} rx={8} fill="#c49a62" /><rect x={220} y={-300} width={30} height={300} rx={8} fill="#c49a62" />
      <circle cx={-235} cy={-305} r={18} fill="#c49a62" /><circle cx={235} cy={-305} r={18} fill="#c49a62" />
    </>}
  </g>
);

// ---------- the house in the Bonngasse, from the street ----------
export const Bonngasse: React.FC = () => (
  <g>
    <defs><Grad id="sky2" stops={[[0, '#9cc3d6'], [1, '#e6dcc3']]} /></defs>
    <rect width={1920} height={1080} fill="url(#sky2)" />
    <ellipse cx={400} cy={150} rx={200} ry={36} fill="#fff" opacity={0.7} />
    {/* neighbours */}
    <g stroke={INK} strokeWidth={SW}>
      <rect x={-20} y={260} width={520} height={600} fill="#c9c0aa" />
      <path d="M-40 270 L240 130 L520 270Z" fill="#6c4b43" />
      <rect x={1440} y={240} width={520} height={620} fill="#b8c2b0" />
      <path d="M1420 250 L1700 110 L1980 250Z" fill="#5d4740" />
      {[[60, 360], [300, 360], [60, 560], [300, 560], [1500, 340], [1720, 340], [1500, 560], [1720, 560]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={120} height={150} fill="#5d7a8c" />
      ))}
      {/* the birth house: salmon facade, white frames */}
      <rect x={520} y={200} width={900} height={660} fill="#e3a98c" />
      <path d="M490 215 L970 40 L1450 215Z" fill="#7a4a3e" />
      <rect x={900} y={90} width={140} height={90} fill="#e3a98c" /><path d="M890 95 L970 50 L1050 95Z" fill="#7a4a3e" />
      {[600, 800, 1060, 1260].map((x) => <g key={x}>
        <rect x={x} y={290} width={110} height={160} fill="#3f5566" /><rect x={x - 10} y={280} width={130} height={180} fill="none" stroke="#f4efe4" strokeWidth={10} />
        <rect x={x} y={520} width={110} height={160} fill="#3f5566" /><rect x={x - 10} y={510} width={130} height={180} fill="none" stroke="#f4efe4" strokeWidth={10} />
      </g>)}
      <rect x={925} y={600} width={110} height={260} rx={50} fill="#5a3c2c" />
      <rect x={905} y={580} width={150} height={30} fill="#f4efe4" />
      <rect x={-20} y={860} width={1960} height={240} fill="#8d8478" />
    </g>
    <path d="M1420 215 L1450 215 L1450 860 L1960 860 L1960 240 L1440 240Z" fill="#2a1838" opacity={0.18} />
    <path d="M520 860 L1420 860 L1600 1080 L700 1080Z" fill="#2a1838" opacity={0.14} />
    <path d="M520 200 L1420 200 L1420 860 L520 860Z" fill="url(#facadeL)" />
    <defs><linearGradient id="facadeL" x1={0} y1={0} x2={1} y2={0.4}><stop offset={0} stopColor="#fff3c4" stopOpacity={0.22} /><stop offset={0.5} stopColor="#fff3c4" stopOpacity={0} /><stop offset={1} stopColor="#2a1838" stopOpacity={0.2} /></linearGradient></defs>
    {Array.from({length: 40}, (_, i) => (
      <ellipse key={i} cx={(i % 10) * 200 + ((Math.floor(i / 10) % 2) * 100)} cy={890 + Math.floor(i / 10) * 50} rx={86} ry={20} fill="#9b9284" stroke="#6f675d" strokeWidth={3} />
    ))}
  </g>
);

// ---------- the court of the Elector: a palace hall ----------
export const Court: React.FC = () => (
  <g>
    <defs><Grad id="hall" stops={[[0, '#e7cf8f'], [1, '#c9a764']]} /></defs>
    <rect width={1920} height={1080} fill="url(#hall)" />
    <g stroke={INK} strokeWidth={SW}>
      {[150, 650, 1270, 1770].map((x) => <g key={x}>
        <rect x={x - 45} y={80} width={90} height={760} fill="#f1e6c8" />
        <rect x={x - 70} y={60} width={140} height={40} fill="#e5d3a6" /><rect x={x - 70} y={820} width={140} height={40} fill="#e5d3a6" />
      </g>)}
      <path d="M760 80 L1160 80 L1160 820 L760 820Z" fill="#8e2f33" />
      <path d="M760 80 Q860 300 800 820 M1160 80 Q1060 300 1120 820" fill="none" stroke="#6c2226" strokeWidth={8} />
      <rect y={840} width={1920} height={240} fill="#6e4b3a" />
      {Array.from({length: 8}, (_, i) => <rect key={i} x={i * 240} y={840} width={120} height={240} fill="#7d5847" strokeWidth={2} />)}
      {/* chandelier */}
      <line x1={960} y1={0} x2={960} y2={70} />
      <path d="M860 90 Q960 150 1060 90" fill="none" stroke="#c7a15a" strokeWidth={10} />
      {[860, 910, 960, 1010, 1060].map((x) => <g key={x}><rect x={x - 6} y={60} width={12} height={30} fill="#f7f1df" strokeWidth={3} /><ellipse cx={x} cy={52} rx={6} ry={10} fill="#ffd36b" stroke="none" /></g>)}
    </g>
    <defs><radialGradient id="chg"><stop offset={0} stopColor="#fff0b8" stopOpacity={0.6} /><stop offset={1} stopColor="#fff0b8" stopOpacity={0} /></radialGradient>
      <linearGradient id="hallsh" x1={0} y1={0} x2={1} y2={0}><stop offset={0} stopColor="#2a1838" stopOpacity={0} /><stop offset={0.7} stopColor="#2a1838" stopOpacity={0.05} /><stop offset={1} stopColor="#2a1838" stopOpacity={0.35} /></linearGradient></defs>
    <ellipse cx={960} cy={70} rx={380} ry={260} fill="url(#chg)" style={{mixBlendMode: 'screen'}} />
    <path d="M760 80 L1160 80 L1400 1080 L520 1080Z" fill="#fff4cc" opacity={0.09} />
    <rect width={1920} height={1080} fill="url(#hallsh)" />
  </g>
);

// ---------- concert hall in Cologne ----------
export const Concert: React.FC = () => (
  <g>
    <defs>
      <Grad id="stage" stops={[[0, '#3a1f2a'], [1, '#1d1218']]} />
      <radialGradient id="spot" cx="50%" cy="60%" r="40%"><stop offset="0%" stopColor="#ffe7a8" stopOpacity={0.5} /><stop offset="100%" stopColor="#ffe7a8" stopOpacity={0} /></radialGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#stage)" />
    <g stroke={INK} strokeWidth={SW}>
      <path d="M0 0 L380 0 Q300 400 360 900 L0 900Z" fill="#7d2029" />
      <path d="M1920 0 L1540 0 Q1620 400 1560 900 L1920 900Z" fill="#7d2029" />
      <rect y={0} width={1920} height={110} fill="#8f2a33" />
      <rect y={760} width={1920} height={140} fill="#5b3a2a" />
    </g>
    <ellipse cx={960} cy={700} rx={700} ry={300} fill="url(#spot)" />
    <defs><linearGradient id="cone" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#ffe9b0" stopOpacity={0.32} /><stop offset={1} stopColor="#ffe9b0" stopOpacity={0.04} /></linearGradient></defs>
    <path d="M900 0 L1020 0 L1320 900 L600 900Z" fill="url(#cone)" style={{mixBlendMode: 'screen'}} />
    {[300, 960, 1620].map((x) => <g key={x} stroke={INK} strokeWidth={4}>
      <path d={`M${x - 90} 170 Q${x} 230 ${x + 90} 170`} fill="none" stroke="#c7a15a" strokeWidth={8} />
      {[-90, -45, 0, 45, 90].map((d) => <g key={d}><rect x={x + d - 5} y={140} width={10} height={26} fill="#f7f1df" /><ellipse cx={x + d} cy={132} rx={6} ry={10} fill="#ffd36b" stroke="none" /></g>)}
    </g>)}
  </g>
);

// rows of audience silhouettes in front of the stage
export const Audience: React.FC<{t: number}> = ({t}) => (
  <g>
    {[0, 1].map((row) => (
      <g key={row}>
        {Array.from({length: 13}, (_, i) => {
          const x = -40 + i * 160 + row * 80, y = 1000 + row * 80, bob = Math.sin(t * 9 + i * 1.7) * 6;
          return <g key={i} fill={row ? '#120b10' : '#1b1118'}>
            <circle cx={x} cy={y - 70 + bob} r={46} />
            <ellipse cx={x - 20} cy={y - 112 + bob} rx={42} ry={16} />
            <rect x={x - 70} y={y - 30 + bob} width={140} height={160} rx={40} />
          </g>;
        })}
      </g>
    ))}
  </g>
);

// a small square piano
export const Piano: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={SW}>
    <rect x={-300} y={-260} width={600} height={180} rx={10} fill="#5a3527" />
    <rect x={-280} y={-120} width={560} height={46} fill="#f6f1e3" />
    {Array.from({length: 27}, (_, i) => <line key={i} x1={-280 + i * 21} y1={-120} x2={-280 + i * 21} y2={-74} strokeWidth={2} />)}
    {Array.from({length: 26}, (_, i) => ([1, 2, 4, 5, 6].includes(i % 7) ? <rect key={i} x={-284 + i * 21} y={-120} width={10} height={26} fill={INK} strokeWidth={0} /> : null))}
    <rect x={-290} y={-80} width={20} height={80} fill="#4a2b20" /><rect x={270} y={-80} width={20} height={80} fill="#4a2b20" />
  </g>
);
