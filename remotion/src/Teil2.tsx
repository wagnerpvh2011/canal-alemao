// "Was wäre, wenn du als Adi Dassler geboren wärst?" Part 2: Kapitel II (Gebrüder Dassler)
import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import './fonts';
import {Adult, Bubble, INK, Kid, Pin, Stamp, SW, Tag} from './art';
import {Dust, Vignette} from './sets';
import {Bench, Desk, Hammer, HZ, Map1900, map1900Pt, Shoe, Washroom} from './sets2';
import {Car, Card as MemberCard, DarkTimes, FactoryFront, Feather, Medal, Podium, Register, SolePlan, Stadium, Suitcase, Track, VillageGate, World} from './sets3';
import {Cam, FPS, Lamp, Polaroid, ShotIdx, Svg, TopDark, useIn, usePop, useT, Watermark} from './Video';

type P = {d: number};
void Kid;

const Card: React.FC = () => {
  const a = useIn(0.3, 1.2), b = useIn(0.9, 1.8), out = useIn(3.7, 4.15);
  return (
    <AbsoluteFill style={{background: '#0c0b0e', alignItems: 'center', justifyContent: 'center', opacity: 1 - out}}>
      <div style={{opacity: a, fontSize: 60, color: '#c9a24a', marginBottom: 10}}>★</div>
      <div style={{opacity: a, fontFamily: 'Oswald', fontWeight: 500, letterSpacing: 10, fontSize: 30, color: '#b8ab8e'}}>KAPITEL II</div>
      <div style={{opacity: b, translate: `0px ${(1 - b) * 14}px`, fontFamily: 'Pirata One', fontSize: 110, color: '#f1e8d4', marginTop: 6}}>Gebrüder Dassler</div>
      <div style={{opacity: b * 0.7, fontFamily: 'Oswald', fontSize: 24, color: '#b8ab8e', marginTop: 14}}>● @deinkanal</div>
    </AbsoluteFill>
  );
};

// L1 Rudolf in the doorway
const S1: React.FC<P> = ({d}) => {
  const k = useIn(0.2, 1.6), p = usePop(1.8);
  return <Cam dur={d} z={[1.0, 1.06]} at={[960, 640]} place="HERZOGENAURACH · 1923"><Svg><Washroom k={1} />
    <Bench x={760} y={740} /><Shoe x={700} y={735} s={0.55} kind="work" />
    <g transform="translate(560 1040)"><Adult who="adi" outfit="apron" face={{mouth: 'o', look: 6}} /></g>
    <g stroke={INK} strokeWidth={SW}><rect x={1180} y={300} width={300} height={600} fill="#2a1d16" /><rect x={1180} y={300} width={300 * (1 - k * 0.8)} height={600} fill="#6b4428" /></g>
    <g transform={`translate(${1330 + (1 - k) * 200} 960) scale(0.95)`} opacity={k}><g transform="scale(-1 1)"><Adult who="rudolf" face={{mouth: 'grin', look: -6}} /></g></g>
    {p > 0.01 && <Tag text="RUDOLF" x={1330} y={340} scale={p} />}</Svg></Cam>;
};
// L2 Rudolf, the salesman
const S2: React.FC<P> = ({d}) => {
  const a = usePop(0.8), b = usePop(1.8), s = usePop(3.0);
  return <Cam dur={d} z={[1.5, 1.6]} at={[960, 620]}><Svg><FactoryFront k={1} />
    <g transform="translate(960 1060)"><Adult who="rudolf" face={{mouth: 'open'}} pose="point" /></g>
    {a > 0.01 && <Bubble text="Guten Tag!" x={640} y={640} w={300} tail={[80, 90]} scale={a * 0.8} />}
    {b > 0.01 && <Bubble text="Die besten Schuhe!" x={1300} y={640} w={420} tail={[-90, 100]} scale={b * 0.8} />}
    <Stamp text="VERKÄUFER" x={960} y={890} scale={s > 0.01 ? (2 - s) * 0.7 : 0} rot={-6} size={52} /></Svg></Cam>;
};
// L3 you build, he sells
const S3: React.FC<P> = ({d}) => {
  const t = useT(); const a = usePop(0.2), b = usePop(1.2);
  return <Cam dur={d} z={[1.0, 1.03]} beat={false}><Svg>
    <svg x={0} y={0} width={960} height={1080} viewBox="480 0 960 1080"><Washroom k={1} /><Bench x={960} y={740} /><Shoe x={900} y={735} s={0.6} kind="spike" /><Hammer x={1040} y={700} t={t} />
      <g transform="translate(1180 1040)"><Adult who="adi" outfit="apron" face={{mouth: 'smile', look: -5}} /></g></svg>
    <svg x={960} y={0} width={960} height={1080} viewBox="480 0 960 1080"><FactoryFront k={1} />
      <g transform="translate(960 1060)"><Adult who="rudolf" face={{mouth: 'grin'}} /></g>
      {Array.from({length: 5}, (_, i) => { const q = Math.min(1, Math.max(0, (t - 1.2 - i * 0.2) * 2.5)); return q > 0 ? <g key={i} transform={`translate(${1090 + i * 22} ${700 - q * 300 - i * 10})`} opacity={1 - Math.max(0, q - 0.8) * 5}><circle r={28} fill="#d8b25a" stroke={INK} strokeWidth={4} /></g> : null; })}</svg>
    <line x1={960} y1={0} x2={960} y2={1080} stroke={INK} strokeWidth={10} />
    {a > 0.01 && <Tag text="DU BAUST" x={480} y={300} scale={a * 1.2} />}
    {b > 0.01 && <Tag text="ER VERKAUFT" x={1440} y={300} scale={b * 1.2} />}</Svg></Cam>;
};
// L4 registration
const S4: React.FC<P> = ({d}) => {
  const s = useIn(2.0, 2.4);
  return <Cam dur={d} z={[1.0, 1.08]} at={[960, 560]} beat={false}><Svg><Register stamp={s} /></Svg></Cam>;
};
// L5 the company sign
const S5: React.FC<P> = ({d}) => {
  const k = usePop(0.2, 13);
  return <Cam dur={d} z={[1.0, 1.05]} at={[960, 480]}><Svg><FactoryFront k={k} /></Svg></Cam>;
};
// L6 a perfect team
const S6: React.FC<P> = ({d}) => {
  const p = usePop(0.6);
  return <Cam dur={d} z={[1.15, 1.2]} at={[960, 640]}><Svg><FactoryFront k={1} />
    <g transform="translate(800 1060)"><Adult who="adi" outfit="apron" face={{mouth: 'grin', look: 6}} /></g>
    <g transform="translate(1120 1060)"><g transform="scale(-1 1)"><Adult who="rudolf" face={{mouth: 'grin', look: -6}} /></g></g>
    <g stroke={INK} strokeWidth={4}><path d="M870 690 Q960 660 1050 690" fill="none" stroke="#e9b991" strokeWidth={34} strokeLinecap="round" /><circle cx={960} cy={672} r={34} fill="#e9b991" /></g>
    {p > 0.01 && <Tag text="TEAM" x={960} y={900} scale={p * 1.4} />}</Svg></Cam>;
};
// L7 talking to athletes, measuring the foot
const S7: React.FC<P> = ({d}) => {
  const k = useIn(1.0, 3.0), p = usePop(3.2);
  return <Cam dur={d} z={[1.0, 1.08]} at={[960, 800]}><Svg><Washroom k={1} />
    <g transform="translate(560 1040)"><Adult who="runner" face={{mouth: 'smile', look: 6}} /></g>
    <g transform="translate(1160 1040)"><g transform="scale(-1 1)"><Adult who="adi" outfit="apron" face={{mouth: 'flat', look: -6, brow: 'up'}} pose="point" /></g></g>
    <g transform="translate(960 960)" stroke={INK} strokeWidth={4}>
      <rect x={-200} y={-60} width={400} height={120} fill="#f1ede2" />
      <path d="M-150 0 C-150 -40 -60 -48 40 -40 C120 -34 160 -14 160 0 C160 14 120 34 40 40 C-60 48 -150 40 -150 0Z" fill="none" strokeDasharray="10 6" />
      <rect x={-160} y={-80} width={320 * k} height={18} fill="#e2c24a" />
      {k > 0.95 && <text x={0} y={-100} textAnchor="middle" fontFamily="Permanent Marker" fontSize={44} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">27 cm</text>}
    </g>
    {p > 0.01 && <Bubble text="Was brauchst du?" x={1250} y={300} w={400} tail={[40, 110]} scale={p * 0.8} />}</Svg></Cam>;
};
// L8 the sketch: lighter, more grip, spikes elsewhere
const S8: React.FC<P> = ({d}) => {
  const a = usePop(0.2), b = usePop(1.2), c = usePop(2.2); const k = useIn(2.2, 2.9);
  const Note: React.FC<{t: string; x: number; y: number; s: number}> = ({t, x, y, s}) => s > 0.01 ? <text x={x} y={y} fontFamily="Permanent Marker" fontSize={62 * s} fill="#2a2420">{t}</text> : null;
  return <Cam dur={d} z={[1.0, 1.06]} at={[960, 560]} beat={false}><Svg><Desk>
    <g transform="translate(-60 80) scale(0.9)"><SolePlan k={k} /></g>
    <Note t="Leichter?" x={-560} y={-260} s={a} />{a > 0.5 && <Feather x={-200} y={-300} s={0.6} />}
    <Note t="Mehr Halt?" x={-40} y={-300} s={b} />{b > 0.5 && <path d="M200 -280 Q260 -150 220 -40" fill="none" stroke="#d0262b" strokeWidth={6} />}
    <Note t="Spikes?" x={300} y={330} s={c} />
  </Desk></Svg></Cam>;
};
// L9 Rudolf drives across the country
const S9: React.FC<P> = ({d}) => {
  const t = useT(); const route = [[HZ[0], HZ[1]], [360, 560], [285, 330], [600, 250], [1060, 360], [860, 760], [HZ[0], HZ[1]]];
  const k = Math.min(0.999, t / (d * 0.9)); const n = route.length - 1; const i = Math.floor(k * n), f = k * n - i;
  const [x0, y0] = map1900Pt(route[i][0], route[i][1]), [x1, y1] = map1900Pt(route[i + 1][0], route[i + 1][1]);
  const pts = route.map(([x, y]) => map1900Pt(x, y));
  const [hx, hy] = map1900Pt(...HZ);
  return <Cam dur={d} z={[1.0, 1.04]} beat={false}><Svg><Map1900 />
    <polyline points={pts.slice(0, i + 1).map((p) => p.join(' ')).concat(`${x0 + (x1 - x0) * f} ${y0 + (y1 - y0) * f}`).join(' ')} fill="none" stroke="#d0262b" strokeWidth={7} strokeDasharray="16 10" />
    {pts.slice(1, i + 1).filter((_, j) => j < 5).map(([x, y], j) => <g key={j} transform={`translate(${x + 30} ${y - 70}) rotate(${(j % 2 ? 6 : -6)})`}><rect x={-60} y={-38} width={120} height={76} fill="#fbf9f2" stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fontFamily="Permanent Marker" fontSize={28} fill="#2a2420">Auftrag</text></g>)}
    <Pin x={hx} y={hy} />
    <Car x={x0 + (x1 - x0) * f} y={y0 + (y1 - y0) * f + 20} s={0.3} t={t} /></Svg></Cam>;
};
// L10 wedding polaroid
const KaetheAdi: React.FC = () => <svg viewBox="460 340 1000 740" preserveAspectRatio="xMidYMid slice"><FactoryFront k={1} />
  <g transform="translate(800 1060)"><Adult who="adi" outfit="suit" face={{mouth: 'grin', look: 6}} /></g>
  <g transform="translate(1110 1060)"><Adult who="kaethe" face={{mouth: 'smile', look: -6}} /></g></svg>;
const S10: React.FC<P> = ({d}) => {
  const p = usePop(0.05, 13), q = usePop(1.8);
  return <Cam dur={d} z={[1.0, 1.05]} at={[960, 500]}><Svg><Map1900 />
    <Polaroid x={960} y={-400 + 920 * p} rot={-5 + 3 * p} caption="Pirmasens · 1934"><KaetheAdi /></Polaroid>
    {p > 0.9 && <Pin x={930} y={258} />}
    {q > 0.01 && <Tag text="KÄTHE" x={1380} y={560} scale={q * 1.2} />}</Svg></Cam>;
};
// L11 Käthe, clever and brave
const S11: React.FC<P> = ({d}) => {
  const a = usePop(1.2), b = usePop(2.0), c = usePop(3.0);
  return <Cam dur={d} z={[1.15, 1.22]} at={[960, 640]}><Svg><Washroom k={1} />
    <g transform="translate(1000 1040)"><Adult who="kaethe" face={{mouth: 'smile', look: -4}} /></g>
    <Bench x={960} y={780} w={620} />
    <g transform="translate(860 750) rotate(-4)" stroke={INK} strokeWidth={4}><rect x={-150} y={-40} width={300} height={40} fill="#f1ede2" />{[0, 1, 2].map((i) => <line key={i} x1={-130} x2={130} y1={-30 + i * 10} y2={-30 + i * 10} stroke="#8c826d" strokeWidth={3} />)}</g>
    {a > 0.01 && <Tag text="KLUG" x={700} y={380} scale={a * 1.2} />}
    {b > 0.01 && <Tag text="MUTIG" x={1300} y={420} scale={b * 1.2} />}
    {c > 0.01 && <Tag text="FIRMA" x={1000} y={260} scale={c * 1.1} />}</Svg></Cam>;
};
// L12 Berlin 1936
const S12: React.FC<P> = ({d}) => {
  const t = useT();
  return <Cam dur={d} z={[1.0, 1.08]} at={[960, 400]} place="BERLIN · 1936"><Svg><Stadium t={t} /></Svg></Cam>;
};
// L13 the dark times
const S13: React.FC<P> = ({d}) => <Cam dur={d} z={[1.0, 1.06]} at={[960, 500]} place="DEUTSCHLAND · 1933"><Svg><DarkTimes /></Svg></Cam>;
// L14 membership cards
const S14: React.FC<P> = ({d}) => {
  const a = usePop(0.3, 13), b = usePop(1.2, 13);
  return <Cam dur={d} z={[1.0, 1.05]} at={[960, 540]} beat={false}><Svg><Desk>
    <g transform={`translate(0 ${(1 - a) * -900})`}><MemberCard name="Adolf Dassler" x={-260} y={-60} rot={-6} /></g>
    <g transform={`translate(0 ${(1 - b) * -900})`}><MemberCard name="Rudolf Dassler" x={260} y={90} rot={5} /></g>
  </Desk><rect width={1920} height={1080} fill="#3a2a10" opacity={0.25} /></Svg></Cam>;
};
// L15 the fastest man in the world
const S15: React.FC<P> = ({d}) => {
  const t = useT(); const p = usePop(1.6);
  return <Cam dur={d} z={[1.0, 1.04]} at={[960, 600]} beat={false}><Svg><Track t={t} />
    <g transform={`translate(${250 + t * 330} 1000) rotate(4)`}><Adult who="owens" face={{mouth: 'flat', brow: 'calm', look: 6}} /></g>
    {p > 0.01 && <Tag text="DER SCHNELLSTE MANN DER WELT" x={960} y={200} scale={p} size={40} />}</Svg></Cam>;
};
// L16 Jesse Owens portrait
const S16: React.FC<P> = ({d}) => {
  const p = usePop(0.4), q = usePop(2.0);
  return <Cam dur={d} z={[1.45, 1.55]} at={[960, 560]}><Svg><Stadium t={0} banner={false} />
    <g transform="translate(960 1060)"><Adult who="owens" face={{mouth: 'smile'}} /></g>
    {p > 0.01 && <Tag text="JESSE OWENS" x={960} y={360} scale={p * 1.1} size={34} />}
    {q > 0.01 && <Tag text="USA" x={1220} y={540} scale={q} />}</Svg></Cam>;
};
// L17 the suitcase in the Olympic village
const S17: React.FC<P> = ({d}) => {
  const t = useT(); const walk = useIn(0.2, 2.6), o = useIn(3.6, 4.4), p = usePop(4.6);
  return <Cam dur={d} z={[1.0, 1.08]} at={[960, 760]} place="MAN SAGT …"><Svg><VillageGate />
    <g transform={`translate(${200 + walk * 560} ${1040 - Math.abs(Math.sin(t * 7)) * 8 * (walk < 1 ? 1 : 0)})`}><Adult who="adi" outfit="suit" face={{mouth: 'smile', look: 6}} /></g>
    <Suitcase x={200 + walk * 560 + 280} y={1010} s={1} open={o} />
    <g transform="translate(1400 1040)" opacity={useIn(2.4, 3.0)}><Adult who="owens" face={{mouth: o > 0.5 ? 'grin' : 'o', look: -6}} /></g>
    {p > 0.01 && <Bubble text="Probier sie an!" x={1080} y={480} w={360} tail={[-150, 110]} scale={p * 0.8} />}</Svg></Cam>;
};
// L18 four gold medals
const S18: React.FC<P> = ({d}) => {
  const m = [usePop(0.1), usePop(0.4), usePop(0.7), usePop(1.0)];
  return <Cam dur={d} z={[1.0, 1.05]} at={[960, 600]}><Svg><Stadium t={0} banner={false} /><Podium />
    <g transform="translate(960 770)"><Adult who="owens" face={{mouth: 'grin'}} /></g>
    {m.map((s, i) => s > 0.01 ? <Medal key={i} x={[300, 620, 1300, 1620][i]} y={560} s={s * 1.2} /> : null)}</Svg></Cam>;
};
// L19 the world knows the shoes
const S19: React.FC<P> = ({d}) => {
  const k = useIn(0.3, 3.4), o = useIn(4.8, 5.6);
  return <Cam dur={d} z={[1.0, 1.06]} at={[1000, 380]}><Svg><World k={k} />
    <Tag text="HERZOGENAURACH" x={1000} y={300} scale={0.8} />
    <rect width={1920} height={1080} fill="#0c0b0e" opacity={o * 0.55} />
    <text x={960} y={560} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={72} fill="#f1e8d4" opacity={o}>Fortsetzung folgt …</text></Svg></Cam>;
};

// ---------- timeline (s), cut just before each narration line ----------
const PAPER = new Set(['Register', 'Skizze', 'Karte · Route', 'Polaroid', 'Ausweise']);
const SHOTS: [string, number, React.FC<P>, boolean?][] = [
  ['Kapitel II', 0, () => <Card />, true],
  ['Rudolf', 4.15, S1], ['Verkäufer', 8.1, S2], ['Bauen · Verkaufen', 13.3, S3], ['Register', 15.8, S4], ['Schild', 20.3, S5], ['Team', 23.0, S6],
  ['Füße', 25.0, S7], ['Skizze', 30.1, S8], ['Karte · Route', 34.2, S9], ['Polaroid', 38.3, S10], ['Käthe', 43.6, S11], ['Berlin', 49.2, S12],
  ['Dunkle Zeit', 54.5, S13], ['Ausweise', 58.2, S14], ['Laufbahn', 63.8, S15], ['Owens', 68.25, S16], ['Koffer', 72.25, S17], ['Gold', 78.85, S18], ['Welt', 81.4, S19],
];
export const TOTAL2 = 88.3;

export const Teil2: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {SHOTS.map(([name, from, C, card], i) => {
      const to = i + 1 < SHOTS.length ? SHOTS[i + 1][1] : TOTAL2;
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
