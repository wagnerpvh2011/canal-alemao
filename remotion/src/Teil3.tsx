// "Was wäre, wenn du als Adi Dassler geboren wärst?" Part 3: Kapitel III (Der Riss)
import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import './fonts';
import {Adult, Bubble, INK, Stamp, Tag} from './art';
import {Dust, Vignette} from './sets';
import {Bench, Desk, Factory, Hammer, Headline, Parlour, Shoe, Thought, Town, Trench, Washroom} from './sets2';
import {FactoryFront} from './sets3';
import {Bars, Bunker, Canvas, Crate, DiningRoom, DinnerTable, Door, Helmet, Jeep, NightSky, NightTown, ShelterBench, Villa} from './sets4';
import {Cam, FPS, Lamp, Polaroid, ShotIdx, Svg, TopDark, useIn, usePop, useT, Watermark} from './Video';

type P = {d: number};
const Flip: React.FC<{children: React.ReactNode}> = ({children}) => <g transform="scale(-1 1)">{children}</g>;
const Big: React.FC<{text: string; x: number; y: number; s: number; size?: number; color?: string; rot?: number}> = ({text, x, y, s, size = 120, color = '#fff', rot = 0}) =>
  s > 0.01 ? <text x={x} y={y} transform={`rotate(${rot} ${x} ${y}) translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`} textAnchor="middle" fontFamily="Permanent Marker" fontSize={size} fill={color} stroke={INK} strokeWidth={12} paintOrder="stroke">{text}</text> : null;

const Card: React.FC = () => {
  const a = useIn(0.3, 1.2), b = useIn(0.9, 1.8), out = useIn(3.6, 4.05);
  return (
    <AbsoluteFill style={{background: '#0c0b0e', alignItems: 'center', justifyContent: 'center', opacity: 1 - out}}>
      <div style={{opacity: a, fontSize: 60, color: '#c9a24a', marginBottom: 10}}>★</div>
      <div style={{opacity: a, fontFamily: 'Oswald', fontWeight: 500, letterSpacing: 10, fontSize: 30, color: '#b8ab8e'}}>KAPITEL III</div>
      <div style={{opacity: b, translate: `0px ${(1 - b) * 14}px`, fontFamily: 'Pirata One', fontSize: 110, color: '#f1e8d4', marginTop: 6}}>Der Riss</div>
      <div style={{opacity: b * 0.7, fontFamily: 'Oswald', fontSize: 24, color: '#b8ab8e', marginTop: 14}}>● @deinkanal</div>
    </AbsoluteFill>
  );
};

// L1 at home it gets tight: the villa at dusk
const S1: React.FC<P> = ({d}) => <Cam dur={d} z={[1.0, 1.1]} at={[960, 520]} place="HERZOGENAURACH"><Svg><Villa lit={1} /></Svg></Cam>;

// L2 two families under one roof
const S2: React.FC<P> = ({d}) => {
  const a = usePop(0.6), b = usePop(1.6), c = usePop(4.0);
  return <Cam dur={d} z={[1.0, 1.08]} at={[960, 560]}><Svg>
    <Villa lit={1} clipKids={(side) => side === 0
      ? <><g transform="translate(540 700) scale(0.4)"><Adult who="adi" face={{mouth: 'smile', look: 6}} /></g><g transform="translate(700 700) scale(0.4)"><Adult who="kaethe" face={{mouth: 'smile', look: -6}} /></g></>
      : <><g transform="translate(1220 700) scale(0.4)"><Adult who="rudolf" face={{mouth: 'flat', look: 6}} /></g><g transform="translate(1380 700) scale(0.4)"><Adult who="friedl" face={{mouth: 'flat', look: -6}} /></g></>} />
    {a > 0.01 && <Tag text="DU & KÄTHE" x={620} y={380} scale={a} />}
    {b > 0.01 && <Tag text="RUDOLF & FRAU" x={1300} y={380} scale={b} />}
    {c > 0.01 && <Tag text="ZWEI FAMILIEN · EIN DACH" x={960} y={300} scale={c * 1.1} size={34} />}</Svg></Cam>;
};

// L3 the two women can't stand each other
const S3: React.FC<P> = ({d}) => {
  const f = useCurrentFrame(); const z = usePop(0.4);
  const bolt = (i: number) => `M${900 + i * 40} ${300 + i * 30} l40 70 l-30 10 l50 90 l-20 -80 l30 -10 l-40 -70Z`;
  return <Cam dur={d} z={[1.2, 1.3]} at={[960, 560]}><Svg><Parlour />
    <g transform="translate(640 1060)"><Adult who="kaethe" face={{mouth: 'frown', brow: 'angry', look: 8}} /></g>
    <g transform="translate(1280 1060)"><Flip><Adult who="friedl" face={{mouth: 'frown', brow: 'angry', look: 8}} /></Flip></g>
    {z > 0.01 && [0, 1].map((i) => <path key={i} d={bolt(i)} fill="#ffd84a" stroke={INK} strokeWidth={4} opacity={(f + i * 5) % 10 < 6 ? 1 : 0.3} transform={`translate(960 560) scale(${z * 1.8}) translate(-960 -380)`} />)}</Svg></Cam>;
};

// L4 every argument at dinner gets louder
const S4: React.FC<P> = ({d}) => {
  const sh = useIn(0.3, d);
  const bub = [usePop(0.3), usePop(0.9), usePop(1.5), usePop(2.1)];
  const who = ['adi', 'kaethe', 'friedl', 'rudolf'] as const; const xs = [420, 760, 1160, 1500];
  return <Cam dur={d} z={[1.0, 1.06]} at={[960, 600]} beat={false}><Svg><DiningRoom shake={sh} />
    {who.map((w, i) => <g key={w} transform={`translate(${xs[i]} 1040)`}>{i < 2 ? <Adult who={w} face={{mouth: i === 1 ? 'open' : 'frown', brow: 'angry', look: 6}} /> : <Flip><Adult who={w} face={{mouth: i === 2 ? 'open' : 'frown', brow: 'angry', look: 6}} /></Flip>}</g>)}
    <DinnerTable shake={sh} />
    {[[760, 260, '!'], [1160, 230, '!!'], [1500, 260, '!!!'], [420, 220, '!!!!']].map(([x, y, t], i) => bub[i] > 0.01 ? <Bubble key={i} text={t as string} x={x as number} y={y as number} w={120 + i * 50} tail={[0, 90]} scale={bub[i] * (0.7 + i * 0.15)} /> : null)}</Svg></Cam>;
};

// L5 every door slammed a bit harder
const S5: React.FC<P> = ({d}) => {
  const c = useIn(0.35, 0.6), hit = useIn(0.6, 0.62) * (1 - useIn(0.62, 1.6)), p = usePop(0.6, 9);
  return <Cam dur={d} z={[1.0, 1.04]} at={[960, 480]} beat={false}><Svg><Door close={c} hit={hit} />
    <Big text="RUMMS!" x={960} y={560} s={p} size={170} color="#ffd84a" rot={-6} /></Svg></Cam>;
};

// L6 1939 war begins
const S6: React.FC<P> = ({d}) => <Cam dur={d} z={[1.0, 1.08]} at={[960, 420]}><Svg><Headline title="KRIEG" sub="Der Zweite Weltkrieg beginnt" date="1. September 1939" /></Svg></Cam>;

// L7 Rudolf to the army, you stay in the factory
const S7: React.FC<P> = ({d}) => {
  const t = useT(); const a = usePop(0.2), b = usePop(1.2);
  return <Cam dur={d} z={[1.0, 1.03]} beat={false}><Svg>
    <svg x={0} y={0} width={960} height={1080} viewBox="480 0 960 1080"><Trench />
      <g transform="translate(960 1060)"><Adult who="rudolf" outfit="soldier" face={{mouth: 'frown', look: 5}} /></g></svg>
    <svg x={960} y={0} width={960} height={1080} viewBox="480 0 960 1080"><Factory /><Bench x={960} y={780} w={640} /><Shoe x={900} y={775} s={0.6} kind="spike" /><Hammer x={1040} y={740} t={t} />
      <g transform="translate(1180 1060)"><Adult who="adi" outfit="apron" face={{mouth: 'flat', look: -5}} /></g></svg>
    <line x1={960} y1={0} x2={960} y2={1080} stroke={INK} strokeWidth={10} />
    {a > 0.01 && <Tag text="RUDOLF · ARMEE" x={480} y={260} scale={a * 1.1} />}
    {b > 0.01 && <Tag text="DU · FABRIK" x={1440} y={260} scale={b * 1.1} />}</Svg></Cam>;
};

// L8 "why me and not him?"
const S8: React.FC<P> = ({d}) => {
  const p = usePop(0.4);
  return <Cam dur={d} z={[1.35, 1.45]} at={[760, 560]}><Svg><Trench />
    <g transform="translate(700 1100)"><Adult who="rudolf" outfit="soldier" face={{mouth: 'frown', brow: 'sad', look: 8}} /></g>
    {p > 0.01 && <Thought x={1180} y={360} r={190} scale={p * 0.85}>
      <text y={-10} textAnchor="middle" fontFamily="Permanent Marker" fontSize={64} fill="#2a2420">Warum ich?</text>
      <text y={60} textAnchor="middle" fontFamily="Permanent Marker" fontSize={40} fill="#8c826d">…und nicht er?</text></Thought>}</Svg></Cam>;
};

// L9 the night people still talk about
const S9: React.FC<P> = ({d}) => <Cam dur={d} z={[1.0, 1.12]} at={[960, 420]} place="HERZOGENAURACH"><Svg><NightTown /></Svg></Cam>;

// L10 1943, air raid, bombs over Franconia
const S10: React.FC<P> = ({d}) => {
  const t = useT(); const p = usePop(0.8, 9);
  return <Cam dur={d} z={[1.0, 1.06]} at={[960, 400]} place="FRANKEN · 1943"><Svg><NightSky t={t + 1} />
    {p > 0.01 && <Tag text="FLIEGERALARM" x={960} y={850} scale={p * 1.3} size={36} />}</Svg></Cam>;
};

// L11 you and Käthe run into the shelter; Rudolf's family is already there
const S11: React.FC<P> = ({d}) => {
  const t = useT(); const door = useIn(0, 0.8), w = useIn(0.6, 2.6), p = usePop(3.0);
  const run = (k: number) => Math.abs(Math.sin(t * 9)) * 10 * (k < 1 ? 1 : 0);
  return <Cam dur={d} z={[1.0, 1.05]} at={[960, 640]} place="LUFTSCHUTZBUNKER"><Svg><Bunker t={t} door={door} vent={false} />
    <g transform="translate(320 1040)"><Adult who="friedl" face={{mouth: 'frown', look: 8}} /></g>
    <g transform="translate(540 1040)"><Adult who="rudolf" face={{mouth: 'frown', brow: 'angry', look: 8}} /></g>
    <ShelterBench x={160} w={560} />
    <g transform={`translate(${1700 - w * 500} ${1040 - run(w)})`} opacity={useIn(0.4, 0.7)}><Flip><Adult who="kaethe" face={{mouth: 'o', look: 8}} /></Flip></g>
    <g transform={`translate(${1850 - w * 470} ${1040 - run(w)})`} opacity={useIn(0.6, 0.9)}><Flip><Adult who="adi" face={{mouth: 'o', look: 8}} /></Flip></g>
    {p > 0.01 && <Tag text="RUDOLF" x={540} y={330} scale={p} />}</Svg></Cam>;
};

// L12 you look up and mutter …
const S12: React.FC<P> = ({d}) => {
  const t = useT(); const p = usePop(0.9), p2 = usePop(2.0);
  return <Cam dur={d} z={[1.15, 1.22]} at={[900, 420]} place="MAN ERZÄHLT SICH …"><Svg><Bunker t={t + 2} />
    <g transform="translate(700 1080)"><Adult who="adi" face={{mouth: 'frown', brow: 'angry', look: 10}} /></g>
    <path d="M790 470 Q840 380 880 290" fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="14 10" opacity={0.8} />
    {p > 0.01 && <Bubble text="Die verdammten Schweine …" x={1240} y={460} w={560} tail={[-260, 60]} scale={p * 0.85} />}
    {p2 > 0.01 && <Bubble text="… sind schon wieder da!" x={1300} y={600} w={520} tail={[-300, 40]} scale={p2 * 0.85} />}</Svg></Cam>;
};

// L13 you mean the planes
const S13: React.FC<P> = ({d}) => {
  const t = useT(); const p = usePop(0.15);
  return <Cam dur={d} z={[1.25, 1.3]} at={[960, 330]} beat={false}><Svg><NightSky t={t + 6} flash={false} />
    {p > 0.01 && <Tag text="DIE FLUGZEUGE" x={960} y={620} scale={p * 1.3} size={36} />}</Svg></Cam>;
};

// L14 but Rudolf is sure: you mean him
const S14: React.FC<P> = ({d}) => {
  const t = useT(); const p = usePop(0.5);
  return <Cam dur={d} z={[1.3, 1.4]} at={[760, 520]}><Svg><Bunker t={t + 4} vent={false} />
    <g transform="translate(700 1100)"><Adult who="rudolf" face={{mouth: 'frown', brow: 'angry', look: 10}} /></g>
    {p > 0.01 && <Thought x={1200} y={360} r={190} scale={p * 0.85}>
      <text y={-14} textAnchor="middle" fontFamily="Permanent Marker" fontSize={56} fill="#2a2420">Er meint</text><text y={64} textAnchor="middle" fontFamily="Permanent Marker" fontSize={72} fill="#c8262c">MICH!</text></Thought>}</Svg></Cam>;
};

// L15 did it really happen? nobody knows: a legend
const BunkerPic: React.FC = () => { const t = useT(); return <><Bunker t={t} /><g transform="translate(700 1080)"><Adult who="adi" face={{mouth: 'open', look: 10}} /></g><g transform="translate(1250 1080)"><Flip><Adult who="rudolf" face={{mouth: 'frown', brow: 'angry', look: 10}} /></Flip></g></>; };
const S15: React.FC<P> = ({d}) => {
  const s = usePop(1.6, 13), q = usePop(3.0);
  return <Cam dur={d} z={[1.0, 1.05]} at={[960, 520]} beat={false}><Svg><Desk>
    <Polaroid x={-120} y={-40} rot={-4} caption="Bunker · 1943"><BunkerPic /></Polaroid>
    {q > 0.01 && <text x={430} y={60} textAnchor="middle" fontFamily="Permanent Marker" fontSize={320 * q} fill="#c8262c">?</text>}
  </Desk><Stamp text="LEGENDE" x={1320} y={820} scale={s > 0.01 ? (2 - s) * 0.8 : 0} rot={-10} size={70} /></Svg></Cam>;
};

// L16 the same year the factory must work for the war
const S16: React.FC<P> = ({d}) => {
  const b = useIn(0.6, 1.3), dark = useIn(0, 1.5);
  return <Cam dur={d} z={[1.0, 1.06]} at={[960, 480]} place="1943"><Svg><FactoryFront k={1} />
    <rect width={1920} height={1080} fill="#2a2a34" opacity={dark * 0.45} />
    <g transform={`translate(960 ${-300 + 800 * b})`} stroke={INK} strokeWidth={6}>
      <rect x={-490} y={-60} width={980} height={150} fill="#6b6c44" />
      <text y={45} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={92} letterSpacing={10} fill="#e9e3c8" stroke="none">RÜSTUNGSBETRIEB</text></g></Svg></Cam>;
};

// L17 instead of shoes: anti-tank weapons
const S17: React.FC<P> = ({d}) => {
  const k = useIn(0.2, 1.4), p = usePop(1.4);
  return <Cam dur={d} z={[1.0, 1.06]} at={[960, 700]}><Svg><Factory />
    <rect width={1920} height={1080} fill="#2a2a34" opacity={0.35} />
    {[[520, 1010], [960, 1030], [1400, 1010], [740, 900], [1180, 900], [960, 790]].map(([x, y], i) => <g key={i} transform={`translate(0 ${(1 - Math.max(0, Math.min(1, k * 1.6 - i * 0.12))) * -1400})`}><Crate x={x} y={y} s={1.1} word="WAFFEN" /></g>)}
    {p > 0.01 && <Tag text="STATT SCHUHEN: WAFFEN" x={960} y={330} scale={p * 1.2} size={34} />}</Svg></Cam>;
};

// L18 1945: the war is over, American soldiers arrive
const S18: React.FC<P> = ({d}) => {
  const t = useT(); const j = useIn(0.2, 3.0), g = useIn(2.4, 4.4), p = usePop(0.6), q = usePop(3.8);
  return <Cam dur={d} z={[1.0, 1.06]} at={[960, 700]} place="HERZOGENAURACH · 1945"><Svg><Town river={false} />
    <Jeep x={-400 + j * 1000} y={1010} s={0.9} t={j < 1 ? t : 0} />
    {[0, 1].map((i) => <g key={i} transform={`translate(${2100 - g * (820 - i * 220)} ${1040 - (g < 1 ? Math.abs(Math.sin(t * 7 + i)) * 8 : 0)})`}><Flip><Adult who="gi" face={{mouth: 'flat', look: 6}} /></Flip></g>)}
    {p > 0.01 && <Tag text="KRIEGSENDE" x={960} y={250} scale={p * 1.2} />}
    {q > 0.01 && <Tag text="AMERIKANISCHE SOLDATEN" x={1500} y={360} scale={q} size={28} />}</Svg></Cam>;
};

// L19 Rudolf is arrested
const S19: React.FC<P> = ({d}) => {
  const t = useT(); const w = useIn(0, d); const s = usePop(1.0, 13);
  const bob = (i: number) => Math.abs(Math.sin(t * 6 + i)) * 7;
  return <Cam dur={d} z={[1.1, 1.15]} at={[960, 620]}><Svg><Town river={false} /><rect width={1920} height={1080} fill="#4a4a60" opacity={0.3} />
    <g transform={`translate(${520 + w * 160} ${1040 - bob(0)})`}><Adult who="gi" face={{mouth: 'flat', look: 6}} /></g>
    <g transform={`translate(${860 + w * 160} ${1040 - bob(1)})`}><Adult who="rudolf" face={{mouth: 'frown', brow: 'sad', look: -6}} /></g>
    <g transform={`translate(${1200 + w * 160} ${1040 - bob(2)})`}><Adult who="gi" face={{mouth: 'flat', look: 6}} /></g>
    <Stamp text="FESTGENOMMEN" x={960} y={260} scale={s > 0.01 ? (2 - s) * 0.75 : 0} rot={-6} size={72} /></Svg></Cam>;
};

// L20 he's convinced you betrayed him
const S20: React.FC<P> = ({d}) => {
  const p = usePop(0.4);
  return <Cam dur={d} z={[1.2, 1.28]} at={[760, 520]}><Svg><rect width={1920} height={1080} fill="#8a8a90" />
    <g transform="translate(682 1100)"><Adult who="rudolf" face={{mouth: 'frown', brow: 'angry', look: 10}} /></g>
    <Bars />
    {p > 0.01 && <Thought x={1260} y={380} r={200} scale={p * 0.85}>
      <text y={-14} textAnchor="middle" fontFamily="Permanent Marker" fontSize={56} fill="#2a2420">Adi hat mich</text>
      <text y={60} textAnchor="middle" fontFamily="Permanent Marker" fontSize={66} fill="#c8262c">verraten!</text></Thought>}</Svg></Cam>;
};

// L21 never proven, but for Rudolf it's the truth
const S21: React.FC<P> = ({d}) => {
  const s = usePop(0.9, 13), q = usePop(2.4);
  return <Cam dur={d} z={[1.0, 1.05]} at={[960, 540]} beat={false}><Svg><Desk>
    <text x={0} y={-160} textAnchor="middle" fontFamily="Permanent Marker" fontSize={150} fill="#2a2420">Verrat?</text>
    {Array.from({length: 5}, (_, i) => <line key={i} x1={-460} x2={460} y1={-40 + i * 50} y2={-40 + i * 50} stroke="#8c826d" strokeWidth={9} />)}
  </Desk><Stamp text="NIE BEWIESEN" x={1060} y={640} scale={s > 0.01 ? (2 - s) * 0.85 : 0} rot={-8} size={80} />
    {q > 0.01 && <Tag text="FÜR RUDOLF: DIE WAHRHEIT" x={960} y={930} scale={q * 1.1} size={34} />}</Svg></Cam>;
};

// L22 you carry on
const S22: React.FC<P> = ({d}) => {
  const t = useT();
  return <Cam dur={d} z={[1.05, 1.1]} at={[900, 700]}><Svg><Washroom k={1} />
    <Bench x={760} y={740} /><Shoe x={700} y={735} s={0.55} kind="work" /><Hammer x={860} y={700} t={t} />
    <g transform="translate(1120 1040)"><Flip><Adult who="adi" outfit="apron" face={{mouth: 'flat', look: 6}} /></Flip></g></Svg></Cam>;
};

// L23 from December 1945 you make shoes for the Americans, from what the war left behind
const S23: React.FC<P> = ({d}) => {
  const t = useT(); const m = useIn(2.2, 4.6), g = useIn(1.0, 2.6), p = usePop(0.3), q = usePop(5.0), o = useIn(d - 2.2, d - 1.2);
  return <Cam dur={d} z={[1.0, 1.06]} at={[960, 640]} place="DEZEMBER 1945"><Svg><Washroom k={1} />
    <Bench x={860} y={740} w={760} />
    <g opacity={1 - m}><Helmet x={700} y={738} s={0.8} /><Canvas x={980} y={700} s={0.7} /></g>
    <g opacity={m}><Shoe x={760} y={735} s={0.6} kind="boot" color="#6b6c44" /><Shoe x={1000} y={735} s={0.6} kind="spike" color="#8a8458" /></g>
    {m > 0.05 && m < 0.95 && <Hammer x={900} y={700} t={t} />}
    <g transform="translate(1400 1040)"><Flip><Adult who="adi" outfit="apron" face={{mouth: m > 0.9 ? 'smile' : 'flat', look: 6}} /></Flip></g>
    <g transform={`translate(${-200 + g * 450} 1040)`}><Adult who="gi" face={{mouth: m > 0.9 ? 'grin' : 'smile', look: 6}} /></g>
    {p > 0.01 && <Tag text="FÜR DIE AMERIKANER" x={960} y={250} scale={p * 1.1} />}
    {q > 0.01 && <Tag text="AUS HELMEN & ZELTEN" x={960} y={340} scale={q * 0.9} size={26} />}
    <rect width={1920} height={1080} fill="#0c0b0e" opacity={o * 0.6} />
    <text x={960} y={560} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={72} fill="#f1e8d4" opacity={o}>Fortsetzung folgt …</text></Svg></Cam>;
};

// ---------- timeline (s), cut ~0.15 s before each narration line ----------
const PAPER = new Set(['Legende', 'Nie bewiesen', 'Zeitung']);
const SHOTS: [string, number, React.FC<P>, boolean?][] = [
  ['Kapitel III', 0, () => <Card />, true],
  ['Villa', 4.05, S1], ['Zwei Familien', 6.05, S2], ['Die Frauen', 13.17, S3], ['Abendessen', 16.23, S4], ['Tür', 19.48, S5], ['Zeitung', 22.36, S6],
  ['Armee · Fabrik', 26.37, S7], ['Warum ich', 29.47, S8], ['Nacht', 33.06, S9], ['Fliegeralarm', 37.25, S10], ['Bunker', 41.61, S11], ['Schweine', 47.1, S12],
  ['Flugzeuge', 51.53, S13], ['Er meint mich', 53.24, S14], ['Legende', 56.08, S15], ['Rüstung', 61.41, S16], ['Waffen', 65.03, S17], ['Amerikaner', 68.55, S18],
  ['Festgenommen', 75.03, S19], ['Verrat', 77.86, S20], ['Nie bewiesen', 81.13, S21], ['Weiter', 85.39, S22], ['Dezember 1945', 87.21, S23],
];
export const TOTAL3 = 96.3;

export const Teil3: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {SHOTS.map(([name, from, C, card], i) => {
      const to = i + 1 < SHOTS.length ? SHOTS[i + 1][1] : TOTAL3;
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
