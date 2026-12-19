// Better building blocks: articulated runner/walker silhouettes, aligned running feet, real stitching close-up, detailed old town map.
import React from 'react';
import {random} from 'remotion';
import {INK} from './art';
import {Shoe} from './sets2';

const SKIN = '#e9b991';
const lim = (x: number, y: number, len: number, ang: number): [number, number] => [x + Math.sin(ang) * len, y + Math.cos(ang) * len];

// ---------- articulated figure (side view), drawn as one flat silhouette ----------
// ph: cycle phase in radians; gait: 'run' | 'walk'; origin at the feet on the ground; facing right
export const Figure: React.FC<{ph: number; gait?: 'run' | 'walk'; color?: string; helmet?: boolean; s?: number}> = ({ph, gait = 'run', color = '#141018', helmet = false, s = 1}) => {
  const run = gait === 'run';
  const A = run ? 0.9 : 0.45, K = run ? 1.3 : 0.6, lean = run ? 0.22 : 0.05;
  const bob = Math.abs(Math.sin(ph)) * (run ? 18 : 6);
  const hip: [number, number] = [0, -300 - bob];
  const sh: [number, number] = [hip[0] + Math.sin(lean) * 230, hip[1] - Math.cos(lean) * 230];
  const leg = (o: number) => {
    const a = Math.sin(ph + o) * A, kneeBend = Math.max(0, Math.sin(ph + o + 1.6)) * K + 0.1;
    const knee = lim(hip[0], hip[1], 150, a);
    const foot = lim(knee[0], knee[1], 150, a - kneeBend);
    const toe: [number, number] = [foot[0] + 50, foot[1] + 4];
    return <path d={`M${hip[0]} ${hip[1]} L${knee[0]} ${knee[1]} L${foot[0]} ${foot[1]} L${toe[0]} ${toe[1]}`} />;
  };
  const arm = (o: number) => {
    const a = -Math.sin(ph + o) * A * 0.9, elbow = lim(sh[0], sh[1], 110, a + Math.PI * 0 + lean);
    const hand = lim(elbow[0], elbow[1], 100, a + (run ? 1.5 : 0.35) + lean); // forearm bends FORWARD (+x = facing direction)
    return <path d={`M${sh[0]} ${sh[1]} L${elbow[0]} ${elbow[1]} L${hand[0]} ${hand[1]}`} />;
  };
  // ground contact: shift down so the lowest foot touches y=0 roughly
  return (
    <g transform={`scale(${s}) translate(0 ${bob + 10})`} fill="none" stroke={color} strokeLinecap="round" strokeLinejoin="round">
      <g strokeWidth={58} opacity={0.8}>{leg(Math.PI)}</g><g strokeWidth={44} opacity={0.8}>{arm(0)}</g>
      <g strokeWidth={50}>
        <path d={`M${hip[0]} ${hip[1]} L${sh[0]} ${sh[1]}`} strokeWidth={112} />
        <g strokeWidth={62}>{leg(0)}</g><g strokeWidth={46}>{arm(Math.PI)}</g>
      </g>
      <circle cx={sh[0] + Math.sin(lean) * 70} cy={sh[1] - 78} r={58} fill={color} stroke="none" />
      <path d={`M${sh[0] + Math.sin(lean) * 70 + 50} ${sh[1] - 92} L${sh[0] + Math.sin(lean) * 70 + 76} ${sh[1] - 70} L${sh[0] + Math.sin(lean) * 70 + 50} ${sh[1] - 60}Z`} fill={color} stroke="none" />
      {helmet && <path d={`M${sh[0] - 70} ${sh[1] - 80} Q${sh[0]} ${sh[1] - 175} ${sh[0] + 75} ${sh[1] - 80}Z`} fill={color} stroke="none" />}
    </g>
  );
};

// ---------- running feet close-up: legs attached to the shoe's ankle ----------
export const RunFeet: React.FC<{t: number; skin?: string; ground?: number; s?: number}> = ({t, skin = '#8a5a3c', ground = 880, s = 1.7}) => {
  const ph = t * 9;
  const leg = (o: number) => {
    const sw = Math.sin(ph + o), lift = Math.max(0, Math.cos(ph + o));
    const ax = 960 + sw * 330, ay = ground - 115 * s - lift * 110;
    const hip: [number, number] = [960 + sw * 60, -200];
    const knee: [number, number] = [(hip[0] + ax) / 2 + 90 + lift * 60, (hip[1] + ay) / 2];
    const rot = -sw * 10 - lift * 14;
    // shoe ankle point in shoe space is (-130, -115): place the shoe so that point sits on (ax, ay)
    return <g>
      <path d={`M${hip[0]} ${hip[1]} L${knee[0]} ${knee[1]} L${ax} ${ay}`} fill="none" stroke={INK} strokeWidth={92} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M${hip[0]} ${hip[1]} L${knee[0]} ${knee[1]} L${ax} ${ay}`} fill="none" stroke={skin} strokeWidth={80} strokeLinecap="round" strokeLinejoin="round" />
      <g transform={`translate(${ax} ${ay}) rotate(${rot})`}>
        <rect x={-46} y={-40} width={92} height={56} rx={14} fill="#f4f4f4" stroke={INK} strokeWidth={5} />
        <Shoe x={130 * s} y={115 * s} s={s} kind="spike" />
      </g>
    </g>;
  };
  return <g>{leg(Math.PI)}{leg(0)}</g>;
};

// ---------- sewing close-up: a seam that grows stitch by stitch ----------
// seam follows the top edge of a big work shoe; k = 0..1 progress
const seamPt = (u: number): [number, number] => {
  // cubic through the upper edge of the shoe (shoe space)
  const p0: [number, number] = [-150, -96], p1: [number, number] = [-60, -70], p2: [number, number] = [60, -76], p3: [number, number] = [150, -36];
  const v = 1 - u;
  return [v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0], v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1]];
};
export const Stitching: React.FC<{t: number; k: number; x?: number; y?: number; s?: number}> = ({t, k, x = 960, y = 640, s = 2.6}) => {
  const N = 16, done = Math.floor(k * N), sub = (k * N) % 1;
  const stitches = Array.from({length: done}, (_, i) => {
    const [ax, ay] = seamPt(i / N + 0.01), [bx, by] = seamPt((i + 0.6) / N);
    return <line key={i} x1={ax} y1={ay} x2={bx} y2={by} stroke="#f4e6c4" strokeWidth={5} strokeLinecap="round" />;
  });
  const [nx, ny] = seamPt(Math.min(0.999, (done + 0.6) / N));
  const dip = Math.sin(sub * Math.PI) * 26; // needle goes in and comes out
  const [lx, ly] = seamPt(Math.max(0, done / N));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Shoe x={0} y={0} s={1} kind="work" />
      {/* the seam guide: pre-punched holes */}
      {Array.from({length: N}, (_, i) => { const [px, py] = seamPt(i / N + 0.01); return <circle key={i} cx={px} cy={py} r={1.8} fill="#2a1a10" />; })}
      {stitches}
      {/* thread from last stitch to the needle eye */}
      <path d={`M${lx} ${ly} Q${(lx + nx) / 2} ${ny - 60 - dip} ${nx + 6} ${ny - 40 - dip}`} fill="none" stroke="#f4e6c4" strokeWidth={2.5} />
      {/* needle */}
      <line x1={nx} y1={ny - dip * 0.3 + 6} x2={nx + 10} y2={ny - 50 - dip} stroke="#d8d8de" strokeWidth={3.5} strokeLinecap="round" />
      {/* left hand holding the heel */}
      <g transform="translate(-205 -30)" stroke={INK} strokeWidth={2.2}>
        <path d="M-60 60 Q-40 10 -10 -10 L30 -40 Q46 -46 50 -34 Q52 -24 40 -14 L22 0 L44 -6 Q56 -6 56 6 Q54 16 40 20 L10 34 Q-10 60 -30 80Z" fill={SKIN} />
        <path d="M-120 110 L-60 60 L-30 80 L-90 140Z" fill="#7d8fa3" />
      </g>
      {/* right hand pinching the needle */}
      <g transform={`translate(${nx + 18} ${ny - 62 - dip})`} stroke={INK} strokeWidth={2.2}>
        <path d="M-6 6 Q-14 -8 -4 -14 Q8 -18 12 -6 Q30 -10 44 4 Q64 26 70 60 L30 80 Q14 50 8 30 Q-2 22 -6 6Z" fill={SKIN} />
        <path d="M70 60 L120 110 L90 140 L30 80Z" fill="#7d8fa3" />
      </g>
      {/* small pull-spark when a stitch completes */}
      {sub < 0.15 && done > 0 && <circle cx={lx} cy={ly} r={8 * (1 - sub / 0.15)} fill="none" stroke="#fff6d0" strokeWidth={2} />}
      {void t}
    </g>
  );
};

// ---------- detailed old map of Herzogenaurach (stylised, not to scale) ----------
const riverY = (x: number) => 540 + Math.sin(x / 300) * 80;
export const OldTownMap: React.FC<{split?: number; labels?: boolean}> = ({split = 0, labels = true}) => {
  const blocks: React.ReactNode[] = [];
  for (let i = 0; i < 120; i++) {
    const cx = 260 + random(`bx${i}`) * 1400, cy = 140 + random(`by${i}`) * 800;
    const d = Math.hypot(cx - 960, (cy - 540) * 1.3);
    if (d > 520) continue;                               // inside the old town wall
    if (Math.abs(cy - riverY(cx)) < 70) continue;        // not in the river
    if (Math.abs(cx - 960) < 40 || Math.abs(cy - 330) < 22 || Math.abs(cy - 760) < 22) continue; // streets
    const w = 34 + random(`bw${i}`) * 40, h = 26 + random(`bh${i}`) * 30, r = (random(`br${i}`) - 0.5) * 12;
    blocks.push(<g key={i} transform={`translate(${cx} ${cy}) rotate(${r})`}><rect x={-w / 2 + 3} y={-h / 2 + 4} width={w} height={h} fill="#6b3a26" opacity={0.35} /><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={random(`bc${i}`) > 0.5 ? '#b0583e' : '#9b4a36'} stroke="#3a2418" strokeWidth={2.5} /><line x1={-w / 2} y1={0} x2={w / 2} y2={0} stroke="#3a2418" strokeWidth={1.5} /></g>);
  }
  const trees = Array.from({length: 90}, (_, i) => {
    const cx = random(`tx${i}`) * 1920, cy = random(`ty${i}`) * 1080;
    if (Math.hypot(cx - 960, (cy - 540) * 1.3) < 560 || Math.abs(cy - riverY(cx)) < 60) return null;
    return <g key={i}><circle cx={cx + 4} cy={cy + 5} r={16} fill="#3a4a2a" opacity={0.3} /><circle cx={cx} cy={cy} r={16} fill={random(`tc${i}`) > 0.5 ? '#6f8a4a' : '#5d7a3e'} stroke="#2e3a20" strokeWidth={2} /></g>;
  });
  const fields = Array.from({length: 10}, (_, i) => {
    const cx = [160, 300, 1650, 1780, 220, 1700, 420, 1500, 120, 1820][i], cy = [180, 900, 200, 860, 560, 520, 120, 960, 760, 380][i];
    return <g key={i} transform={`translate(${cx} ${cy}) rotate(${(random(`fr${i}`) - 0.5) * 30})`}><rect x={-110} y={-60} width={220} height={120} fill={i % 2 ? '#d9cf9a' : '#c9c088'} stroke="#8a7a50" strokeWidth={2} />
      {Array.from({length: 9}, (_, j) => <line key={j} x1={-110 + j * 27} y1={-60} x2={-110 + j * 27} y2={60} stroke="#a89a68" strokeWidth={2} />)}</g>;
  });
  const river = Array.from({length: 41}, (_, i) => `${i * 50 - 40} ${riverY(i * 50 - 40)}`).join(' L');
  return (
    <g>
      <defs>
        <radialGradient id="paper" cx="50%" cy="50%" r="75%"><stop offset={0} stopColor="#efe3c0" /><stop offset={0.7} stopColor="#e2d2a4" /><stop offset={1} stopColor="#bfa774" /></radialGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#paper)" />
      {Array.from({length: 7}, (_, i) => <circle key={i} cx={random(`sx${i}`) * 1920} cy={random(`sy${i}`) * 1080} r={60 + random(`sr${i}`) * 120} fill="#a88a50" opacity={0.08} />)}
      {fields}{trees}
      {/* roads leaving town */}
      <g fill="none" stroke="#c4ac78" strokeWidth={14} strokeLinecap="round"><path d="M960 0 L960 1080" /><path d="M0 330 Q480 300 960 330 T1920 300" /><path d="M0 820 Q600 780 960 760 T1920 840" /></g>
      <g fill="none" stroke="#8a7450" strokeWidth={2} strokeDasharray="10 8"><path d="M960 0 L960 1080" /><path d="M0 330 Q480 300 960 330 T1920 300" /></g>
      {/* town wall */}
      <ellipse cx={960} cy={540} rx={540} ry={415} fill="#e8dbb4" stroke="#6a5038" strokeWidth={10} />
      <ellipse cx={960} cy={540} rx={540} ry={415} fill="none" stroke="#e8dbb4" strokeWidth={3} strokeDasharray="14 10" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * Math.PI * 2; return <rect key={i} x={960 + Math.cos(a) * 540 - 16} y={540 + Math.sin(a) * 415 - 16} width={32} height={32} fill="#9a8466" stroke="#4a3624" strokeWidth={3} />; })}
      {/* streets inside */}
      <g fill="none" stroke="#f4ead0" strokeWidth={22}><path d="M960 125 L960 955" /><path d="M420 330 L1500 330" /><path d="M430 760 L1490 760" /></g>
      {/* river with banks */}
      <path d={`M${river}`} fill="none" stroke="#5d8aa0" strokeWidth={96} strokeLinejoin="round" />
      <path d={`M${river}`} fill="none" stroke="#8fbcd0" strokeWidth={74} strokeLinejoin="round" />
      {Array.from({length: 14}, (_, i) => { const x = 60 + i * 140; return <path key={i} d={`M${x} ${riverY(x) - 6} q18 -8 36 0`} fill="none" stroke="#d8ecf3" strokeWidth={3} />; })}
      {/* bridges */}
      {[960, 640, 1300].map((x) => <g key={x} transform={`translate(${x} ${riverY(x)}) rotate(${Math.cos(x / 300) * 80 / 300 * 57})`}><rect x={-24} y={-62} width={48} height={124} fill="#bfa98a" stroke="#4a3624" strokeWidth={4} /><line x1={-24} y1={-62} x2={-24} y2={62} stroke="#4a3624" strokeWidth={8} /><line x1={24} y1={-62} x2={24} y2={62} stroke="#4a3624" strokeWidth={8} /></g>)}
      {blocks}
      {/* market square + church */}
      <rect x={880} y={380} width={160} height={110} fill="#efe6cc" stroke="#6a5038" strokeWidth={4} />
      <g transform="translate(1140 420)" fill="#8a6a50" stroke="#3a2418" strokeWidth={4}><rect x={-80} y={-22} width={160} height={44} /><rect x={-22} y={-60} width={44} height={120} /><circle cx={-80} cy={0} r={26} /></g>
      {/* compass rose */}
      <g transform="translate(1760 940)" stroke="#4a3624" strokeWidth={3}><circle r={70} fill="#efe3c0" /><path d="M0 -90 L14 0 L0 90 L-14 0Z" fill="#a3262c" /><path d="M-90 0 L0 14 L90 0 L0 -14Z" fill="#4a3624" /><text y={-100} textAnchor="middle" fontFamily="Lora" fontWeight={700} fontSize={30} fill="#4a3624" stroke="none">N</text></g>
      {/* scale bar */}
      <g transform="translate(120 1000)"><rect width={240} height={14} fill="#efe3c0" stroke="#4a3624" strokeWidth={3} /><rect width={60} height={14} fill="#4a3624" /><rect x={120} width={60} height={14} fill="#4a3624" /><text y={44} fontFamily="Lora" fontStyle="italic" fontSize={24} fill="#4a3624">0 — 200 m</text></g>
      {labels && <g fontFamily="Lora" fontStyle="italic" fill="#3a2a1a">
        <text x={430} y={riverY(430) + 10} fontSize={40} transform={`rotate(${Math.cos(430 / 300) * 15} 430 ${riverY(430)})`} fill="#2a4a5a">Aurach</text>
        <text x={960} y={445} textAnchor="middle" fontSize={26}>Marktplatz</text>
        <text x={1140} y={500} textAnchor="middle" fontSize={26}>Kirche</text>
      </g>}
      {/* frame + cartouche */}
      <rect x={24} y={24} width={1872} height={1032} fill="none" stroke="#4a3624" strokeWidth={8} />
      <rect x={40} y={40} width={1840} height={1000} fill="none" stroke="#4a3624" strokeWidth={2} />
      <g transform="translate(260 120)"><rect x={-200} y={-58} width={400} height={104} rx={8} fill="#efe3c0" stroke="#4a3624" strokeWidth={4} /><text y={0} textAnchor="middle" fontFamily="Pirata One" fontSize={52} fill="#3a2a1a">Herzogenaurach</text><text y={34} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={22} fill="#5a4a36">Franken</text></g>
      {/* the split */}
      {split > 0 && <>
        <path d={`M${river}`} fill="none" stroke="#d0262b" strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - split} />
        <path d={`M-40 -40 L1960 -40 L1960 ${riverY(1960)} L${river.split(' L').reverse().join(' L')} Z`} fill="#2f6bd0" opacity={0.13 * split} />
        <path d={`M${river} L1960 1120 L-40 1120 Z`} fill="#d0262b" opacity={0.13 * split} />
      </>}
    </g>
  );
};
