// "Was wäre, wenn du als Adi Dassler geboren wärst?" Part 1: hook + Kapitel I (Die Waschküche)
import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import './fonts';
import {Adult, Bubble, INK, Kid, Pin, Stamp, SW, Tag} from './art';
import {Candle, Crib, Dust, Vignette} from './sets';
import {Bench, BakeryFront, BakeryInside, Bulb, Clockwork, ClosedGate, Desk, Dough, Factory, Hammer, Headline, HZ, Map1900, map1900Pt, Parlour, Pitch, Shoe, Thought, Town, TownMap, Trench, Washroom} from './sets2';
import {Cam, FPS, Lamp, MarkerCircle, Polaroid, ShotIdx, Svg, TopDark, useIn, usePop, useT, Watermark} from './Video';

type P = {d: number};
const ADI = '#6a7d5a';

// ---------- props ----------
const Book2: React.FC<{k: number}> = ({k}) => (
  <g>
    <rect width={1920} height={1080} fill="#25160f" />
    <g transform="translate(960 560)">
      <path d="M-760 -400 Q-380 -440 0 -390 Q380 -440 760 -400 L760 420 Q380 380 0 430 Q-380 380 -760 420Z" fill="#2f3a5a" stroke={INK} strokeWidth={SW} transform="scale(1.03)" />
      <path d="M-740 -390 Q-370 -430 0 -380 L0 410 Q-370 370 -740 400Z" fill="#f2e9d4" stroke={INK} strokeWidth={4} />
      <path d="M740 -390 Q370 -430 0 -380 L0 410 Q370 370 740 400Z" fill="#f4ecd9" stroke={INK} strokeWidth={4} />
      <line x1={0} y1={-380} x2={0} y2={410} stroke="#c8b998" strokeWidth={10} />
      <g transform="translate(-370 0)"><circle r={90} fill="#2f3a5a" stroke={INK} strokeWidth={5} /><text y={30} textAnchor="middle" fontFamily="Pirata One" fontSize={100} fill="#f4ecd9">A</text>
        <text y={160} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={34} fill="#4a3a2a">aus dem Archiv von</text>
        <text y={210} textAnchor="middle" fontFamily="Lora" fontWeight={700} fontSize={40} fill="#2a2420">@deinkanal</text></g>
      <text x={370} y={-120} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={46} fill="#4a3a2a" opacity={Math.min(1, k * 3)}>Das Leben von</text>
      <text x={370} y={30} textAnchor="middle" fontFamily="Pirata One" fontSize={120} fill="#2a2420"
        style={{clipPath: `inset(0 ${100 - 100 * Math.min(1, Math.max(0, k * 1.4 - 0.2))}% 0 0)`}}>Adi Dassler</text>
      <text x={370} y={110} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={38} fill="#4a3a2a" opacity={Math.max(0, k * 2 - 1)}>1900 – 1978</text>
      <line x1={170} x2={170 + 400 * Math.max(0, k - 0.6) / 0.4} y1={160} y2={160} stroke="#a3262c" strokeWidth={6} />
    </g>
  </g>
);
const BabyPhoto: React.FC = () => <svg viewBox="560 380 800 700" preserveAspectRatio="xMidYMid slice"><Parlour /><Crib x={960} y={930} /><g transform="translate(960 760) scale(1.15)"><Kid age="baby" face={{mouth: 'o'}} /></g><Crib x={960} y={930} front /></svg>;

// ---------- the shots ----------
// hook
const H1: React.FC<P> = ({d}) => {
  const t = useT(); const a = usePop(0.4), b = usePop(0.9); const k = useIn(0.8, 2.6);
  return <Cam dur={d} z={[1.0, 1.05]} at={[960, 640]}><Svg><Town dusk />
    <g transform="translate(700 1000) scale(1.05)"><g transform="scale(-1 1)"><Adult who="rudolf" face={{mouth: 'frown', brow: 'angry', look: -6}} /></g></g>
    <g transform="translate(1220 1000) scale(1.05)"><Adult who="adi" outfit="apron" face={{mouth: 'frown', brow: 'angry', look: 6, closed: t > 2.2 && t < 2.35}} /></g>
    <path d="M960 200 L930 380 L990 520 L940 700 L980 1080" fill="none" stroke="#d0262b" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
    {a > 0.01 && <Tag text="RUDOLF" x={700} y={380} scale={a} />}
    {b > 0.01 && <Tag text="DU" x={1220} y={380} scale={b} />}
  </Svg></Cam>;
};
const H2: React.FC<P> = ({d}) => {
  const k = useIn(0.3, 2.2), a = usePop(1.2), b = usePop(1.6);
  return <Cam dur={d} z={[1.05, 1.12]}><Svg><TownMap split={k} />
    {a > 0.01 && <Tag text="ADI" x={500} y={250} scale={a * 1.4} />}
    {b > 0.01 && <Tag text="RUDOLF" x={1400} y={820} scale={b * 1.4} />}</Svg></Cam>;
};
const H3: React.FC<P> = ({d}) => {
  const p = usePop(1.4);
  return <Cam dur={d} z={[1.0, 1.06]} at={[960, 760]}><Svg><Pitch /><Shoe x={960} y={900} s={2.6} kind="boot" stripes={3} rot={-4} />
    <Stamp text="WELTMEISTER" x={1350} y={330} scale={p > 0.01 ? 2 - p : 0} rot={-8} size={64} /></Svg></Cam>;
};
const H4: React.FC<P> = ({d}) => {
  const k = useIn(0.2, 1.8);
  return <Cam dur={d} z={[1.1, 1.16]} at={[960, 560]}><Svg><Desk>
    <g transform="translate(0 120)"><Shoe x={0} y={0} s={2.4} kind="spike" stripes={0} />
      {[0, 1, 2].map((i) => { const kk = Math.min(1, Math.max(0, k * 3 - i)); return <path key={i} d={`M${-72 + i * 82} -34 L${24 + i * 82} -230`} stroke="#1d1a1d" strokeWidth={34} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - kk} />; })}
    </g></Desk></Svg></Cam>;
};
const H5: React.FC<P> = ({d}) => {
  const k = useIn(0.15, 2.3, (x) => x);
  const road = 'M-520 260 C-380 60 -260 300 -120 120 S60 -120 160 60 S380 260 480 -40 S560 -260 520 -300';
  const marks: [number, string, React.ReactNode][] = [
    [0.22, '1924', <Shoe key="a" x={0} y={8} s={0.28} kind="work" />],
    [0.45, '1936', <g key="b" stroke={INK} strokeWidth={4}><circle r={34} fill="#d8b25a" /><path d="M-14 -34 L-24 -64 M14 -34 L24 -64" strokeWidth={8} stroke="#2f6bd0" /></g>],
    [0.68, '1949', <Shoe key="c" x={0} y={8} s={0.28} kind="spike" stripes={3} />],
    [0.86, '1954', <g key="d" stroke={INK} strokeWidth={4}><path d="M-30 -40 L30 -40 Q30 10 0 14 Q-30 10 -30 -40Z" fill="#d8b25a" /><rect x={-6} y={14} width={12} height={18} fill="#d8b25a" /><rect x={-22} y={32} width={44} height={10} fill="#8a5a36" /></g>],
  ];
  const pos = [[-210, 230], [0, -30], [330, 160], [500, -170]];
  return <Cam dur={d} z={[1.0, 1.05]} at={[960, 560]}><Svg><Desk>
    <path d={road} fill="none" stroke="#cdbb8f" strokeWidth={70} strokeLinecap="round" />
    <path d={road} fill="none" stroke="#d0262b" strokeWidth={10} strokeDasharray="30 20" strokeLinecap="round" pathLength={1000} style={{strokeDasharray: `${1000 * k} 1000`}} />
    <g transform="translate(-520 260)" stroke={INK} strokeWidth={4}><rect x={-44} y={-40} width={88} height={60} fill="#efe4cc" /><path d="M-54 -38 L0 -84 L54 -38Z" fill="#9b4a36" /></g>
    <text x={-520} y={335} textAnchor="middle" fontFamily="Permanent Marker" fontSize={32} fill="#2a2420">Herzogenaurach</text><text x={-520} y={375} textAnchor="middle" fontFamily="Permanent Marker" fontSize={32} fill="#a3262c">1900</text>
    {marks.map(([at, yr, icon], m) => { const v = Math.min(1, Math.max(0, (k - at) * 8)); return <g key={yr} transform={`translate(${pos[m][0]} ${pos[m][1]}) scale(${v})`}><circle r={60} fill="#f7f1df" stroke={INK} strokeWidth={4} />{icon}<text y={100} textAnchor="middle" fontFamily="Permanent Marker" fontSize={40} fill="#a3262c">{yr}</text></g>; })}
    <g transform="translate(520 -330)" opacity={Math.min(1, Math.max(0, (k - 0.95) * 20))} stroke={INK} strokeWidth={4}><circle r={56} fill="#6f9fb4" /><path d="M-30 -30 q20 10 10 30 q-10 20 10 30 M10 -48 q20 20 30 10" fill="none" stroke="#3f6b3a" strokeWidth={10} /></g>
  </Desk></Svg></Cam>;
};
const H6: React.FC<P> = ({d}) => <Cam dur={d} z={[0.97, 1.0]} drift={[0, 0]}><Svg><Book2 k={useIn(0.05, 1.6)} /></Svg></Cam>;

const Card: React.FC = () => {
  const a = useIn(0.3, 1.2), b = useIn(0.9, 1.8), out = useIn(3.3, 3.75);
  return (
    <AbsoluteFill style={{background: '#0c0b0e', alignItems: 'center', justifyContent: 'center', opacity: 1 - out}}>
      <div style={{opacity: a, fontSize: 60, color: '#c9a24a', marginBottom: 10}}>★</div>
      <div style={{opacity: a, fontFamily: 'Oswald', fontWeight: 500, letterSpacing: 10, fontSize: 30, color: '#b8ab8e'}}>KAPITEL I</div>
      <div style={{opacity: b, translate: `0px ${(1 - b) * 14}px`, fontFamily: 'Pirata One', fontSize: 110, color: '#f1e8d4', marginTop: 6}}>Die Waschküche</div>
      <div style={{opacity: b * 0.7, fontFamily: 'Oswald', fontSize: 24, color: '#b8ab8e', marginTop: 14}}>● @deinkanal</div>
    </AbsoluteFill>
  );
};

// Kapitel I
const K1: React.FC<P> = ({d}) => {
  const [hx, hy] = map1900Pt(...HZ);
  return <Cam dur={d} z={[1.3, 1.4]} at={[hx, hy]} place="FRANKEN · 1900"><Svg><Map1900 /><Pin x={hx} y={hy} /><MarkerCircle cx={hx - 150} cy={hy - 30} rx={230} ry={70} k={useIn(0.5, 1.6)} /></Svg></Cam>;
};
const K2: React.FC<P> = ({d}) => {
  const p = usePop(0.05, 13);
  return <Cam dur={d} z={[1.0, 1.05]} at={[960, 500]}><Svg><Map1900 />
    <Polaroid x={960} y={-400 + 900 * p} rot={-6 + 4 * p} caption="Herzogenaurach, 1900"><BabyPhoto /></Polaroid>
    {p > 0.9 && <Pin x={920} y={238} />}</Svg></Cam>;
};
const K3: React.FC<P> = ({d}) => {
  const a = usePop(0.3), b = usePop(0.8), c = usePop(1.6);
  return <Cam dur={d} z={[1.0, 1.05]} at={[960, 700]} place="HERZOGENAURACH · 1900"><Svg><Parlour />
    <g transform="translate(420 1000) scale(1.0)"><Adult who="christoph" face={{mouth: 'smile'}} /></g>
    <g transform="translate(1500 1000) scale(1.0)"><Adult who="mother" face={{mouth: 'smile'}} /></g>
    {[[700, '#8a4a5a'], [1240, '#5a6a8a'], [1370, '#8a7a4a']].map(([x, o], i) => <g key={i} transform={`translate(${x} 1000) scale(0.7)`}><Kid age="kid" outfit={o as string} face={{mouth: 'smile', look: (i - 1) * 4}} /></g>)}
    <Crib x={960} y={1000} /><g transform="translate(960 830) scale(0.95)"><Kid age="baby" face={{mouth: 'o'}} /></g><Crib x={960} y={1000} front />
    {a > 0.01 && <Tag text="PAPA CHRISTOPH" x={420} y={360} scale={a * 0.9} />}
    {b > 0.01 && <Tag text="MAMA PAULINE" x={1500} y={360} scale={b * 0.9} />}
    {c > 0.01 && <Tag text="DU" x={960} y={570} scale={c} />}
  </Svg></Cam>;
};
const K4: React.FC<P> = ({d}) => {
  const t = useT();
  return <Cam dur={d} z={[1.0, 1.05]} at={[960, 640]} place="SCHUHFABRIK"><Svg><Factory />
    <g transform="translate(960 1000)"><Adult who="christoph" outfit="apron" face={{mouth: 'flat', look: 4}} /></g>
    <Bench x={960} y={720} /><Shoe x={900} y={715} s={0.6} kind="work" /><Hammer x={1080} y={700} t={t} /></Svg></Cam>;
};
const K5: React.FC<P> = ({d}) => {
  const t = useT();
  return <Cam dur={d} z={[1.35, 1.42]} at={[900, 860]}><Svg><Parlour />
    {[0, 1, 2].map((i) => <Shoe key={i} x={640 + i * 150} y={990} s={0.5} kind="work" color={i % 2 ? '#3a2a22' : '#6b4128'} />)}
    {[0, 1, 2, 3].map((i) => { const q = (t * 0.6 + i / 4) % 1; const x = 680 + (i % 3) * 150 + q * (1060 - 680 - (i % 3) * 150); return <path key={i} d={`M${x} ${930 - q * 140} q24 -22 0 -44 q-24 -22 0 -44`} fill="none" stroke="#6b4128" strokeWidth={10} strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />; })}
    <g transform="translate(1120 1000) scale(0.9)"><Kid age="kid" outfit={ADI} face={{mouth: 'grin', closed: true}} /></g></Svg></Cam>;
};
const K6: React.FC<P> = ({d}) => {
  const p = usePop(0.2);
  return <Cam dur={d} z={[1.6, 1.68]} at={[960, 760]}><Svg><Parlour /><g transform="translate(960 1000) scale(1)"><Kid age="kid" outfit={ADI} face={{mouth: 'smile'}} /></g>
    {p > 0.01 && <Tag text="ADI" x={960} y={590} scale={p * 1.1} />}</Svg></Cam>;
};
const K7: React.FC<P> = ({d}) => {
  const t = useT(); const p = usePop(0.4), q = usePop(0.7), r = usePop(1.0);
  return <Cam dur={d} z={[1.0, 1.05]} at={[960, 700]} place="SCHULHOF"><Svg><Town river={false} />
    {[[380, '#8a4a5a'], [620, '#5a6a8a'], [1500, '#8a7a4a']].map(([x, o], i) => <g key={i} transform={`translate(${x} ${980 + Math.abs(Math.sin(t * 7 + i)) * -30}) scale(0.8)`}><Kid age="kid" outfit={o as string} arms="up" face={{mouth: 'open', brow: 'up'}} /></g>)}
    <g transform="translate(1100 980) scale(0.8)"><Kid age="kid" outfit={ADI} face={{mouth: 'flat', look: 5}} /></g>
    {p > 0.01 && <Bubble text="HAHA!" x={380} y={560} w={220} tail={[0, 110]} scale={p * 0.8} />}
    {q > 0.01 && <Bubble text="FANG MICH!" x={700} y={480} w={330} tail={[-60, 120]} scale={q * 0.8} />}
    {r > 0.01 && <Bubble text="…" x={1150} y={560} w={160} tail={[-30, 110]} scale={r * 0.8} />}</Svg></Cam>;
};
const K8: React.FC<P> = ({d}) => {
  const t = useT();
  return <Cam dur={d} z={[1.2, 1.26]} at={[960, 700]}><Svg><Parlour />
    <g transform="translate(860 930) scale(1.1)"><Kid age="kid" outfit={ADI} arms="keys" face={{mouth: 'flat', look: 6, brow: 'up'}} /></g>
    <Bench x={960} y={820} w={1000} />
    <g transform="translate(1150 750) scale(0.42)"><Clockwork table={false} spread={0.12 + 0.05 * Math.sin(t * 6)} t={t} /></g>
    <g transform={`translate(1010 800) rotate(${30 + Math.sin(t * 8) * 18})`} stroke={INK} strokeWidth={4}><rect x={-8} y={-110} width={16} height={110} fill="#a5764a" /><rect x={-3} y={-170} width={6} height={70} fill="#9a9aa0" /></g>
    <circle cx={1010} cy={800} r={20} fill="#e9b991" stroke={INK} strokeWidth={4} /><circle cx={1290} cy={800} r={20} fill="#e9b991" stroke={INK} strokeWidth={4} /></Svg></Cam>;
};
const K9: React.FC<P> = ({d}) => <Cam dur={d} z={[1.0, 1.05]} at={[960, 480]}><Svg><rect width={1920} height={1080} fill="#4a3324" /><g transform="translate(960 480)"><Clockwork spread={useIn(0.1, 1.2, (x) => 1 - (1 - x) ** 3)} t={useT()} /></g></Svg></Cam>;
const K10: React.FC<P> = ({d}) => {
  const p = usePop(0.4); const b = usePop(1.6);
  return <Cam dur={d} z={[1.0, 1.06]} at={[960, 620]}><Svg><Parlour /><g transform="translate(880 930)"><Kid age="kid" outfit={ADI} arms="keys" face={{mouth: b > 0.5 ? 'grin' : 'flat', brow: 'up', look: -5}} /></g>
    <Bench x={960} y={820} w={900} /><g transform="translate(1220 745) scale(0.45)"><Clockwork table={false} spread={1 - useIn(0.1, 1.0)} t={useT()} /></g>
    {p > 0.01 && <text x={1250} y={420} fontFamily="Permanent Marker" fontSize={150 * p} fill="#d0262b">?</text>}
    {b > 0.01 && <Bulb x={600} y={420} scale={b * 0.8} />}</Svg></Cam>;
};
const K11: React.FC<P> = ({d}) => {
  const s = usePop(2.0);
  return <Cam dur={d} z={[1.0, 1.06]} at={[960, 620]}><Svg><BakeryFront />
    <g transform="translate(400 1000) scale(0.95)"><Adult who="christoph" face={{mouth: 'smile', look: 6}} pose="stand" /></g>
    <g transform="translate(1540 1000) scale(0.95)"><Adult who="mother" face={{mouth: 'smile', look: -6}} /></g>
    <g transform="translate(1200 1000) scale(0.85)"><Kid age="kid" outfit={ADI} face={{mouth: 'flat', brow: 'sad'}} /></g>
    <Stamp text="BÄCKER" x={960} y={250} scale={s > 0.01 ? 2.1 - 1.1 * s : 0} rot={-6} /></Svg></Cam>;
};
const K12: React.FC<P> = ({d}) => {
  const t = useT();
  return <Cam dur={d} z={[1.0, 1.06]} at={[800, 640]} place="BÄCKEREI · 4:30 UHR"><Svg><BakeryInside />
    <g transform="translate(760 1000) scale(0.95)"><Adult who="adi" outfit="baker" face={{mouth: 'flat', brow: 'sad', closed: (t % 2.4) < 0.5}} /></g>
    <Dough x={760} y={760} t={t} /></Svg></Cam>;
};
const K13: React.FC<P> = ({d}) => {
  const p = usePop(0.3); const x = useIn(1.1, 1.6);
  return <Cam dur={d} z={[1.5, 1.58]} at={[900, 500]}><Svg><BakeryInside /><g transform="translate(760 1000) scale(0.95)"><Adult who="adi" outfit="baker" face={{mouth: 'flat', look: 6}} /></g>
    <Thought x={1180} y={300} scale={p * 0.8}>{[0, 1, 2].map((i) => <ellipse key={i} cx={-70 + i * 70} cy={0} rx={50} ry={32} fill="#c98a4a" stroke={INK} strokeWidth={4} />)}
      <line x1={-150} y1={-80} x2={150} y2={80} stroke="#d0262b" strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - x} /></Thought></Svg></Cam>;
};
const K14: React.FC<P> = ({d}) => {
  const p = usePop(0.15);
  return <Cam dur={d} z={[1.5, 1.6]} at={[900, 500]}><Svg><BakeryInside /><g transform="translate(760 1000) scale(0.95)"><Adult who="adi" outfit="baker" face={{mouth: 'grin', brow: 'up', look: 6}} /></g>
    <Thought x={1180} y={300} scale={0.8}><g opacity={p}><circle r={150} fill="#ffe27a" opacity={0.4} /><Shoe x={0} y={50} s={0.65} kind="spike" /></g></Thought></Svg></Cam>;
};
const K15: React.FC<P> = ({d}) => {
  const p = usePop(0.1, 14);
  return <Cam dur={d} z={[1.0 + 0.3 * (1 - p), 1.0]} drift={[0, 0]}><Svg><Headline title="KRIEG!" sub="Deutschland im Krieg" date="August 1914" /></Svg></Cam>;
};
const K16: React.FC<P> = ({d}) => {
  const t = useT();
  return <Cam dur={d} z={[1.0, 1.06]} at={[960, 600]} place="WESTFRONT · 1918"><Svg><Trench />
    <g transform="translate(900 1060) scale(1.0)"><Adult who="adi" outfit="soldier" face={{mouth: 'frown', brow: 'sad', look: Math.sin(t * 1.5) * 5}} /></g>
    <rect width={1920} height={1080} fill="#101828" opacity={0.25} /></Svg></Cam>;
};
const K17: React.FC<P> = ({d}) => {
  const p = usePop(0.8);
  return <Cam dur={d} z={[1.0, 1.06]} at={[960, 640]}><Svg><Town river={false} />
    <g transform="translate(760 1000)"><Adult who="adi" outfit="soldier" face={{mouth: 'smile'}} /></g>
    <g transform="translate(1180 1000)"><Adult who="mother" face={{mouth: p > 0.5 ? 'open' : 'o', brow: 'up'}} /></g>
    {p > 0.01 && <text x={970} y={380} textAnchor="middle" fontSize={120 * p} fill="#d0262b">♥</text>}</Svg></Cam>;
};
const K18: React.FC<P> = ({d}) => {
  const t = useT();
  return <Cam dur={d} z={[1.0, 1.06]} at={[960, 640]} place="DEUTSCHLAND · 1919"><Svg><ClosedGate />
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${280 + i * 140} ${1040}) scale(0.62)`}><Adult who={i % 2 ? 'rudolf' : 'christoph'} outfit={i % 2 ? 'shirt' : 'shirt'} face={{mouth: 'frown', brow: 'sad', look: 6, closed: (t + i) % 3 < 0.2}} /></g>)}
    <g transform="translate(1600 1040) scale(0.62)"><Adult who="adi" outfit="soldier" face={{mouth: 'frown', brow: 'sad', look: -6}} /></g></Svg></Cam>;
};
const K19: React.FC<P> = ({d}) => {
  const b = usePop(0.4);
  return <Cam dur={d} z={[1.7, 1.78]} at={[960, 560]}><Svg><Town /><g transform="translate(960 1060)"><Adult who="adi" face={{mouth: 'grin', brow: 'up', look: 4}} /></g>
    {b > 0.01 && <Bulb x={1240} y={380} scale={b * 0.7} />}</Svg></Cam>;
};
const K20: React.FC<P> = ({d}) => {
  const t = useT(); const p = usePop(1.4);
  return <Cam dur={d} z={[1.0, 1.06]} at={[960, 640]} place="WASCHKÜCHE"><Svg><Washroom k={0} t={t} />
    <g transform="translate(1260 1040)"><Adult who="adi" face={{mouth: 'grin'}} /></g>
    <path d={`M1300 ${560 - t * 120} l120 4 l-10 160 l-100 0Z`} fill="#f4f0e6" stroke={INK} strokeWidth={4} transform={`rotate(${t * 40} 1350 ${600 - t * 120})`} />
    <g transform="translate(440 1040)"><Adult who="mother" face={{mouth: p > 0.3 ? 'o' : 'smile', brow: p > 0.3 ? 'angry' : 'calm'}} /></g>
    {p > 0.01 && <Bubble text="ADI?!" x={470} y={320} w={240} tail={[0, 120]} scale={p * 0.8} />}</Svg></Cam>;
};
const K21: React.FC<P> = ({d}) => {
  const k = useIn(0.1, 0.9); const p = usePop(1.2);
  return <Cam dur={d} z={[1.0, 1.06]} at={[960, 640]}><Svg><Washroom k={k} />
    <Bench x={960} y={740} /><Shoe x={900} y={735} s={0.55} kind="work" />
    <g transform="translate(1180 1040)"><Adult who="adi" outfit="apron" face={{mouth: 'smile'}} /></g>
    {p > 0.01 && <Tag text="DEINE WERKSTATT" x={960} y={470} scale={p} />}</Svg></Cam>;
};
const K22: React.FC<P> = ({d}) => {
  const t = useT(); const c = usePop(1.6);
  return <Cam dur={d} z={[1.0, 1.06]} at={[960, 700]}><Svg><Washroom k={1} />
    <Bench x={960} y={740} />
    {Array.from({length: 7}, (_, i) => { const s = Math.min(1, Math.max(0, (t - i * 0.25) * 3)); return s > 0 ? <Shoe key={i} x={700 + (i % 4) * 130} y={735 - Math.floor(i / 4) * 70 - (1 - s) * 400} s={0.4} kind="work" color={i % 2 ? '#3a2a22' : '#6b4128'} rot={(i % 3 - 1) * 8} /> : null; })}
    <g transform="translate(1340 1040)"><Adult who="adi" outfit="apron" face={{mouth: 'smile', look: -5}} /></g>
    {c > 0.01 && <g transform={`translate(1300 380) scale(${c})`}><circle r={70} fill="#d8b25a" stroke={INK} strokeWidth={5} /><text y={18} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={48} fill={INK}>5</text><text x={90} y={20} fontFamily="Permanent Marker" fontSize={56} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">+ Pfennig</text></g>}</Svg></Cam>;
};
const K23: React.FC<P> = ({d}) => {
  const t = useT();
  return <Cam dur={d} z={[1.0, 1.08]} at={[960, 700]} place="NACHTS"><Svg><Washroom k={1} night />
    <rect width={1920} height={1080} fill="#0a0f24" opacity={0.3} />
    <g transform="translate(1150 1060)"><Adult who="adi" outfit="apron" face={{mouth: 'flat', look: -6, brow: 'calm'}} /></g>
    <Bench x={960} y={740} /><Shoe x={900} y={735} s={0.6} kind="spike" />
    <path d={`M960 650 Q${1010 + Math.sin(t * 5) * 30} ${560 + Math.cos(t * 5) * 40} ${1060 + Math.sin(t * 5) * 18} ${640 - Math.abs(Math.sin(t * 5)) * 80}`} fill="none" stroke="#f1ede2" strokeWidth={4} />
    <line x1={1060 + Math.sin(t * 5) * 18} y1={640 - Math.abs(Math.sin(t * 5)) * 80} x2={1060 + Math.sin(t * 5) * 18} y2={700 - Math.abs(Math.sin(t * 5)) * 80} stroke="#c8c8d0" strokeWidth={5} strokeLinecap="round" />
    <circle cx={1060 + Math.sin(t * 5) * 18} cy={710 - Math.abs(Math.sin(t * 5)) * 80} r={18} fill="#e9b991" stroke={INK} strokeWidth={4} />
    <rect x={642} y={706} width={16} height={34} fill="#f7f1df" stroke={INK} strokeWidth={3} /><Candle x={650} y={690} r={300} /></Svg></Cam>;
};
const K24: React.FC<P> = ({d}) => {
  const p = usePop(1.3); const g = useIn(0.2, 1.2);
  return <Cam dur={d} z={[1.25, 1.4]} at={[920, 700]}><Svg><Washroom k={1} night /><rect width={1920} height={1080} fill="#0a0f24" opacity={0.35} />
    <Bench x={960} y={740} /><circle cx={920} cy={680} r={260} fill="#ffe7a8" opacity={0.3 * g} /><Shoe x={920} y={735} s={0.8} kind="spike" />
    <rect x={642} y={706} width={16} height={34} fill="#f7f1df" stroke={INK} strokeWidth={3} /><Candle x={650} y={690} r={300} />
    {p > 0.01 && <Tag text="FÜR SPORT" x={920} y={520} scale={p} />}</Svg></Cam>;
};
const K25: React.FC<P> = ({d}) => {
  const o = useIn(0.6, 1.6);
  return <Cam dur={d} z={[1.0, 1.04]}><Svg><Washroom k={1} night /><rect width={1920} height={1080} fill="#0a0f24" opacity={0.35} />
    <Bench x={960} y={740} /><Shoe x={920} y={735} s={0.6} kind="spike" />
    <g transform="translate(1160 1040)"><Adult who="adi" outfit="apron" face={{mouth: 'smile', closed: true}} /></g>
    <rect x={642} y={706} width={16} height={34} fill="#f7f1df" stroke={INK} strokeWidth={3} /><Candle x={650} y={690} r={300} />
    <text x={960} y={200} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={60} fill="#f1e8d4" opacity={o}>Fortsetzung folgt …</text></Svg></Cam>;
};

// ---------- timeline (s), cut to the narration in public/dassler/timing ----------
const PAPER = new Set(['Plan · Streifen', 'Karte · Weg', 'Buch', 'Karte · Franken', 'Polaroid', 'Uhr', 'Uhr · zerlegt', 'Zeitung']);
const SHOTS: [string, number, React.FC<P>, boolean?][] = [
  ['Brüder', 0, H1], ['Stadt geteilt', 3.9, H2], ['Weltmeister', 7.5, H3], ['Plan · Streifen', 11.1, H4], ['Karte · Weg', 14.3, H5], ['Buch', 16.9, H6],
  ['Kapitel I', 18.95, () => <Card />, true],
  ['Karte · Franken', 22.7, K1], ['Polaroid', 25.6, K2], ['Familie', 29.3, K3], ['Schuhfabrik', 33.1, K4], ['Leder', 35.7, K5], ['Adi', 38.5, K6],
  ['Schulhof', 40.2, K7], ['Uhr', 42.7, K8], ['Uhr · zerlegt', 44.9, K9], ['Idee', 47.6, K10], ['Bäckerei', 50.5, K11], ['Backstube', 54.3, K12],
  ['Brötchen', 58.2, K13], ['Schuh-Gedanke', 60.0, K14], ['Zeitung', 62.4, K15], ['Front', 64.6, K16], ['Heimkehr', 67.6, K17], ['Keine Arbeit', 69.7, K18],
  ['Verrückt', 73.1, K19], ['Waschküche', 75.2, K20], ['Werkstatt', 78.8, K21], ['Nachbarn', 82.2, K22], ['Nachts', 86.1, K23], ['Für Sport', 90.2, K24], ['Ende', 93.3, K25],
];
export const TOTAL1 = 95.8;

export const Teil1: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {SHOTS.map(([name, from, C, card], i) => {
      const to = i + 1 < SHOTS.length ? SHOTS[i + 1][1] : TOTAL1;
      return (
        <Sequence key={name} name={name} from={Math.round(from * FPS)} durationInFrames={Math.round(to * FPS) - Math.round(from * FPS)}>
          <ShotIdx.Provider value={i}><C d={to - from} /></ShotIdx.Provider>
          {!card && PAPER.has(name) && <Lamp />}
          {!card && <TopDark />}
          {!card && <Dust n={PAPER.has(name) ? 14 : 28} />}
          {!card && <Vignette />}
          {!card && <Watermark />}
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
