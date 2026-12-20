// Part 2, new style: Kapitel II "Gebrüder Dassler"
import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence} from 'remotion';
import './fonts';
import {Adult, Bubble, INK} from './art';
import {Dust, Vignette} from './sets';
import {Bench, Desk, Hammer, Shoe, Washroom} from './sets2';
import {Card as MemberCard, Car, DarkTimes, FactoryFront, Feather, Medal, Register, SolePlan, Stadium, Suitcase, Track, VillageGate} from './sets3';
import {Fx} from './Gancho2';
import {City, Corner, Dashed, Label, Rim, SilDefs} from './Gancho3';
import {Figure, RunFeet} from './fx2';
import {CITIES, EuropeMap, WorldMap} from './maps';
import {FPS, Polaroid, Svg, TopDark, useIn, usePop, useT, Watermark} from './Video';

type P = {d: number};
const Pop: React.FC<{text: string; x: number; y: number; at?: number; size?: number; color?: string; rot?: number}> = ({text, x, y, at = 0, size = 140, color = '#fff', rot = -4}) => {
  const p = usePop(at, 9);
  return p > 0.01 ? <text x={x} y={y} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={size} fill={color} stroke={INK} strokeWidth={14} paintOrder="stroke" letterSpacing={3}
    transform={`translate(${x} ${y}) rotate(${rot}) scale(${p}) translate(${-x} ${-y})`}>{text}</text> : null;
};
const Card: React.FC = () => {
  const a = useIn(0.3, 1.2), b = useIn(0.9, 1.8), out = useIn(3.6, 4.05);
  return <AbsoluteFill style={{background: '#0c0b0e', alignItems: 'center', justifyContent: 'center', opacity: 1 - out}}>
    <div style={{opacity: a, fontSize: 60, color: '#c9a24a', marginBottom: 10}}>★</div>
    <div style={{opacity: a, fontFamily: 'Oswald', fontWeight: 500, letterSpacing: 10, fontSize: 30, color: '#b8ab8e'}}>KAPITEL II</div>
    <div style={{opacity: b, translate: `0px ${(1 - b) * 14}px`, fontFamily: 'Pirata One', fontSize: 110, color: '#f1e8d4', marginTop: 6}}>Gebrüder Dassler</div>
  </AbsoluteFill>;
};
const Brothers: React.FC<{gray?: boolean}> = () => <Svg><FactoryFront k={1} />
  <g transform="translate(800 1060)"><Adult who="adi" outfit="apron" face={{mouth: 'grin', look: 6}} /></g>
  <g transform="translate(1120 1060)"><g transform="scale(-1 1)"><Adult who="rudolf" face={{mouth: 'grin', look: -6}} /></g></g>
  <g stroke={INK} strokeWidth={4}><path d="M870 690 Q960 660 1050 690" fill="none" stroke="#e9b991" strokeWidth={34} strokeLinecap="round" /><circle cx={960} cy={672} r={34} fill="#e9b991" /></g></Svg>;

// 1 one day Rudolf stands in the door (backlit silhouette, then reveal)
const S1: React.FC<P> = ({d}) => { const r = useIn(0.9, 1.6);
  return <Fx d={d} at={[1330, 600]} base={1.25} push={0.08}><Svg><SilDefs /><Washroom k={1} /><rect width={1920} height={1080} fill="#1a1420" opacity={0.45} />
    <rect x={1180} y={300} width={300} height={600} fill="#fff1c8" stroke={INK} strokeWidth={6} />
    <ellipse cx={1330} cy={940} rx={420} ry={60} fill="#fff1c8" opacity={0.25} />
    <g transform="translate(1330 960) scale(0.95)"><g opacity={1 - r} filter="url(#sil)"><g transform="scale(-1 1)"><Adult who="rudolf" /></g></g><g opacity={r}><g transform="scale(-1 1)"><Adult who="rudolf" face={{mouth: 'grin', look: -6}} /></g></g></g>
    <Label text="RUDOLF" x={900} y={250} tx={1250} ty={420} at={1.1} /></Svg></Fx>; };
// 2 you build the shoes (close-up)
const S2: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[760, 700]} base={1.9} push={0.06} whip={1}><Svg><Washroom k={1} /><Bench x={760} y={760} /><Shoe x={720} y={755} s={0.7} kind="spike" /><Hammer x={880} y={720} t={t * 1.6} /></Svg></Fx>; };
// 3 he sells them (coins)
const S3: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 640]} base={1.3} push={0.06} whip={-1}><Svg><FactoryFront k={1} />
  <g transform="translate(960 1060)"><Adult who="rudolf" pose="point" face={{mouth: 'open', brow: 'up'}} /></g>
  {Array.from({length: 7}, (_, i) => { const q = Math.min(1, Math.max(0, (t - 0.1 - i * 0.12) * 2.2)); return q > 0 ? <g key={i} transform={`translate(${1150 + i * 30} ${760 - q * 420 - i * 8})`} opacity={1 - Math.max(0, q - 0.8) * 5}><circle r={30} fill="#d8b25a" stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={30} fill="#8a6a2a">M</text></g> : null; })}
  <Label text="DER VERKÄUFER" x={520} y={260} tx={860} ty={520} at={0.3} /></Svg></Fx>; };
// 4 1 July 1924 official
const S4: React.FC<P> = ({d}) => <Fx d={d} at={[960, 540]} push={0.08} whip={1}><Svg><Register stamp={useIn(1.6, 1.9)} /><Corner text="1. JULI 1924" /></Svg></Fx>;
// 5 the company sign drops
export const S5: React.FC<P> = ({d}) => <Fx d={d} at={[960, 480]} push={0.1} shake={[[0.35, 0.8, 14]]}><Svg><FactoryFront k={usePop(0.05, 13)} /><Corner text="HERZOGENAURACH · 1924" /></Svg></Fx>;
// 6 you talk to athletes, look at their feet
const S6: React.FC<P> = ({d}) => { const k = useIn(1.2, 2.6);
  return <Fx d={d} at={[960, 800]} push={0.08} whip={-1}><Svg><Washroom k={1} />
    <g transform="translate(560 1040)"><Adult who="runner" face={{mouth: 'smile', look: 6}} /></g>
    <g transform="translate(1160 1040)"><g transform="scale(-1 1)"><Adult who="adi" outfit="apron" face={{mouth: 'flat', look: -6, brow: 'up'}} pose="point" /></g></g>
    <g transform="translate(960 960)" stroke={INK} strokeWidth={4}><rect x={-200} y={-60} width={400} height={120} fill="#f1ede2" />
      <path d="M-150 0 C-150 -40 -60 -48 40 -40 C120 -34 160 -14 160 0 C160 14 120 34 40 40 C-60 48 -150 40 -150 0Z" fill="none" strokeDasharray="10 6" />
      <rect x={-160} y={-80} width={320 * k} height={18} fill="#e2c24a" /></g>
    <Label text="SPORTLER" x={420} y={260} tx={560} ty={520} at={0.2} /></Svg></Fx>; };
// 7 lighter? more grip? spikes elsewhere?
const S7: React.FC<P> = ({d}) => { const a = usePop(0.1), b = usePop(1.0), c = usePop(1.9), k = useIn(1.9, 2.6);
  const Note: React.FC<{tx: string; x: number; y: number; s: number}> = ({tx, x, y, s}) => s > 0.01 ? <text x={x} y={y} fontFamily="Permanent Marker" fontSize={66 * s} fill="#2a2420">{tx}</text> : null;
  return <Fx d={d} at={[960, 540]} push={0.08}><Svg><Desk>
    <g transform="translate(-60 80) scale(0.9)"><SolePlan k={k} /></g>
    <Note tx="Leichter?" x={-560} y={-260} s={a} />{a > 0.5 && <Feather x={-200} y={-300} s={0.6} />}
    <Note tx="Mehr Halt?" x={-40} y={-300} s={b} /><Note tx="Spikes?" x={300} y={330} s={c} /></Desk></Svg></Fx>; };
// 8 Rudolf drives across the country and comes back with orders (real map)
const ROUTE = ['Herzogenaurach', 'Nürnberg', 'München', 'Stuttgart', 'Frankfurt', 'Köln', 'Hamburg', 'Berlin', 'Leipzig', 'Herzogenaurach'];
const S8: React.FC<P> = ({d}) => { const t = useT(); const k = Math.min(0.999, t / (d * 0.92));
  return <Fx d={d} at={[960, 560]} push={0.05}><Svg><EuropeMap show={ROUTE.slice(0, -1)}>{(Pj) => {
    const pts = ROUTE.map((n) => Pj(CITIES[n])); const n = pts.length - 1, i = Math.floor(k * n), f = k * n - i;
    const cx = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, cy = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f;
    return <g><polyline points={pts.slice(0, i + 1).map((q) => q.join(' ')).concat(`${cx} ${cy}`).join(' ')} fill="none" stroke="#d0262b" strokeWidth={7} strokeDasharray="16 10" />
      {pts.slice(1, i + 1).filter((_, j) => j < n - 1).map(([x, y], j) => <g key={j} transform={`translate(${x + 26} ${y - 66}) rotate(${j % 2 ? 6 : -6})`}><rect x={-62} y={-30} width={124} height={60} fill="#fbf9f2" stroke={INK} strokeWidth={4} /><text y={10} textAnchor="middle" fontFamily="Permanent Marker" fontSize={26} fill="#2a2420">Auftrag</text></g>)}
      <Car x={cx} y={cy + 16} s={0.26} t={t} /></g>; }}</EuropeMap></Svg></Fx>; };
// 9 a perfect team
const S9: React.FC<P> = ({d}) => <Fx d={d} at={[960, 620]} base={1.15} push={0.06} flash><Brothers /><Svg><Pop text="PERFEKTES TEAM" x={960} y={260} at={0.1} size={100} /></Svg></Fx>;
// 10 "For now." — freeze, grey, a crack between them
const S10: React.FC<P> = ({d}) => { const k = useIn(0.05, 0.45, Easing.out(Easing.cubic));
  return <AbsoluteFill><Fx d={d} at={[960, 620]} base={1.2} push={0} gray><Brothers /></Fx>
    <Svg><path d="M960 0 L940 160 L985 300 L935 470 L990 640 L945 820 L975 1080" fill="none" stroke="#d0262b" strokeWidth={12} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
      <Pop text="NOCH." x={1450} y={300} at={0.1} size={150} rot={-6} /></Svg></AbsoluteFill>; };
// 11 in Pirmasens you meet Käthe
const S11: React.FC<P> = ({d}) => <Fx d={d} at={[960, 470]} push={0.08} whip={1}><Svg><rect width={1920} height={1080} fill="#2a1c22" /><ellipse cx={960} cy={560} rx={700} ry={520} fill="#e88a7a" opacity={0.25} />
  <Rim c="#ffb0a0"><g transform="translate(960 1720) scale(2.6)"><Adult who="kaethe" face={{mouth: 'smile', look: 0}} /></g></Rim>
  <City name="PIRMASENS" sub="PFALZ" x={420} y={260} at={0.1} /><Label text="KÄTHE" x={1500} y={300} tx={1160} ty={460} at={0.9} /></Svg></Fx>;
// 12 1934 you marry (polaroid)
const KaetheAdi: React.FC = () => <svg viewBox="460 340 1000 740" preserveAspectRatio="xMidYMid slice"><FactoryFront k={1} />
  <g transform="translate(800 1060)"><Adult who="adi" outfit="suit" face={{mouth: 'grin', look: 6}} /></g>
  <g transform="translate(1110 1060)"><Adult who="kaethe" face={{mouth: 'smile', look: -6}} /></g></svg>;
const S12: React.FC<P> = ({d}) => { const p = usePop(0.05, 13); return <Fx d={d} at={[960, 520]} push={0.06}><Svg><Desk>
  <Polaroid x={0} y={-1000 + 980 * p} rot={-5 + 3 * p} caption="Hochzeit · 1934"><KaetheAdi /></Polaroid></Desk></Svg></Fx>; };
// 13 clever, brave, will lead the firm one day (dashed future sign)
const S13: React.FC<P> = ({d}) => { const f = useIn(1.9, 2.3) * (1 - useIn(d - 0.4, d));
  return <Fx d={d} at={[960, 600]} push={0.08} whip={-1}><Svg><Washroom k={1} /><Bench x={960} y={780} w={620} />
    <g transform="translate(1000 1040)"><Adult who="kaethe" face={{mouth: 'smile', look: -4}} /></g>
    <g transform="translate(860 750) rotate(-4)" stroke={INK} strokeWidth={4}><rect x={-150} y={-40} width={300} height={40} fill="#f1ede2" />{[0, 1, 2].map((i) => <line key={i} x1={-130} x2={130} y1={-30 + i * 10} y2={-30 + i * 10} stroke="#8c826d" strokeWidth={3} />)}</g>
    <Label text="KLUG" x={520} y={330} tx={880} ty={520} at={0.2} /><Label text="MUTIG" x={1460} y={360} tx={1080} ty={560} at={0.9} />
    <g transform="translate(1000 170)"><Dashed k={f}><rect x={-260} y={-60} width={520} height={110} rx={10} /><text y={20} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={64} fill="#e8f2ff" stroke="none" letterSpacing={6}>DIE CHEFIN</text></Dashed></g></Svg></Fx>; };
// 14 Berlin 1936
const S14: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 420]} push={0.08} flash><Svg><Stadium t={t} /><City name="BERLIN" sub="OLYMPISCHE SPIELE" x={960} y={840} at={0.2} /></Svg></Fx>; };
// 15 Germany ruled by the Nazis (dark, no symbols)
const S15: React.FC<P> = ({d}) => <Fx d={d} at={[960, 500]} push={0.06} whip={1}><Svg><DarkTimes /><Corner text="DEUTSCHLAND · 1933–1945" /></Svg></Fx>;
// 16 you and Rudolf joined the party (cards)
const S16: React.FC<P> = ({d}) => { const a = usePop(0.3, 13), b = usePop(1.0, 13);
  return <Fx d={d} at={[960, 540]} push={0.06}><Svg><Desk>
    <g transform={`translate(0 ${(1 - a) * -900})`}><MemberCard name="Adolf Dassler" x={-260} y={-60} rot={-6} /></g>
    <g transform={`translate(0 ${(1 - b) * -900})`}><MemberCard name="Rudolf Dassler" x={260} y={90} rot={5} /></g>
  </Desk><rect width={1920} height={1080} fill="#3a2a10" opacity={0.25} /></Svg></Fx>; };
// 17 on the track only one counts for you (Adi in the stands)
const S17: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[700, 460]} push={0.06} whip={-1}><Svg><Stadium t={t} banner={false} /><rect width={1920} height={1080} fill="#000" opacity={0.25} />
  <Rim c="#ffe0a0"><g transform="translate(700 1700) scale(2.5)"><Adult who="adi" outfit="suit" face={{mouth: 'flat', brow: 'up', look: 9}} /></g></Rim></Svg></Fx>; };
// 18 the fastest man in the world
const S18: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 760]} push={0.06} flash><Svg><Track t={t * 2} />
  {Array.from({length: 8}, (_, i) => <rect key={i} x={1920 - ((t * 2600 + i * 400) % 2400)} y={150 + i * 110} width={260} height={8} fill="#fff" opacity={0.45} />)}
  <RunFeet t={t} skin="#8a5a3c" /><Pop text="DER SCHNELLSTE MANN DER WELT" x={960} y={180} at={0.1} size={70} rot={0} /></Svg></Fx>; };
// 19 Jesse Owens, a Black athlete from the USA (respectful portrait)
const S19: React.FC<P> = ({d}) => <Fx d={d} at={[960, 470]} push={0.08} whip={1}><Svg><Stadium t={0} banner={false} /><rect width={1920} height={1080} fill="#1a1426" opacity={0.35} />
  <Rim c="#ffd27a"><g transform="translate(960 1720) scale(2.6)"><Adult who="owens" face={{mouth: 'smile', look: 0}} /></g></Rim>
  <Label text="JESSE OWENS" x={420} y={260} tx={760} ty={460} at={0.2} /><Corner text="USA" /></Svg></Fx>;
// 20 they say: a suitcase full of shoes into the Olympic village
const S20: React.FC<P> = ({d}) => { const t = useT(); const x = -300 + useIn(0, 2.4, Easing.out(Easing.cubic)) * 1100;
  return <Fx d={d} at={[960, 760]} push={0.06} whip={-1}><Svg><VillageGate />
    <Car x={x} y={1000} s={0.75} t={t}><Suitcase x={-40} y={-150} s={0.7} /></Car>
    <Label text="KOFFER VOLLER SCHUHE" x={1450} y={560} tx={x - 20} ty={820} at={1.6} /><Corner text="MAN SAGT …" /></Svg></Fx>; };
// 21 and talk him into wearing your spikes
const S21: React.FC<P> = ({d}) => { const o = useIn(0.3, 1.0), p = usePop(1.2);
  return <Fx d={d} at={[960, 760]} base={1.1} push={0.08}><Svg><VillageGate />
    <g transform="translate(600 1040)"><Adult who="adi" outfit="suit" face={{mouth: 'smile', look: 6}} /></g><Suitcase x={880} y={1010} s={1} open={o} />
    <g transform="translate(1400 1040)"><Adult who="owens" face={{mouth: o > 0.5 ? 'grin' : 'o', look: -6}} /></g>
    {p > 0.01 && <Bubble text="Probier sie an!" x={1000} y={480} w={360} tail={[-260, 110]} scale={p * 0.8} />}<Corner text="MAN SAGT …" /></Svg></Fx>; };
// 22 Owens wins (silhouette breaks the tape)
const S22: React.FC<P> = ({d}) => { const t = useT(); const x = 300 + t * 700, snap = x > 1150;
  return <Fx d={d} at={[960, 640]} push={0.08} flash={false}><Svg><Stadium t={t} banner={false} />
    <rect width={1920} height={1080} fill="#ff7a2a" opacity={0.3} style={{mixBlendMode: 'multiply'}} />
    {snap ? <><path d="M1150 720 Q1100 760 1060 840" stroke="#fff" strokeWidth={6} fill="none" /><path d="M1170 720 Q1230 760 1270 830" stroke="#fff" strokeWidth={6} fill="none" /></> : <line x1={1160} y1={560} x2={1160} y2={1000} stroke="#fff" strokeWidth={6} />}
    <g transform={`translate(${x} 1000)`}><Figure ph={t * 11} s={0.8} color="#1a1420" /></g>
    {snap && <Pop text="SIEG!" x={1450} y={300} at={0} size={160} />}</Svg></Fx>; };
// 23 one, two, three, four gold
const S23: React.FC<P> = ({d}) => { const at = [0.05, 0.85, 1.65, 2.5]; const m = at.map((a) => usePop(a, 10));
  return <Fx d={d} at={[960, 540]} push={0.06}><Svg><rect width={1920} height={1080} fill="#1a1426" />
    <ellipse cx={960} cy={560} rx={800} ry={400} fill="#ffd27a" opacity={0.12} />
    {m.map((s, i) => s > 0.01 ? <Medal key={i} x={[420, 780, 1140, 1500][i]} y={560} s={s * 1.6} /> : null)}
    <Pop text={`${m.filter((s) => s > 0.5).length}× GOLD`} x={960} y={920} at={0.05} size={110} rot={0} /></Svg></Fx>; };
// 24 suddenly the whole world knows the shoes from the laundry room (real world map)
const S24: React.FC<P> = ({d}) => { const k = useIn(0.2, d - 0.8); const o = useIn(d - 0.9, d);
  return <Fx d={d} at={[1000, 420]} push={0.08}><Svg><WorldMap k={k} />
    <Label text="AUS DER WASCHKÜCHE" x={760} y={180} tx={1000} ty={330} at={0.4} />
    <rect width={1920} height={1080} fill="#000" opacity={o} /></Svg></Fx>; };

export const KAP: [string, number, React.FC<P>][] = [
  ['Kapitel II', 0, () => <Card />],
  ['Tür', 4.08, S1], ['Bauen', 6.57, S2], ['Verkaufen', 8.01, S3], ['Register', 9.27, S4], ['Schild', 13.36, S5], ['Sportler', 15.77, S6], ['Skizze', 19.14, S7],
  ['Karte', 22.9, S8], ['Team', 26.66, S9], ['Noch', 28.81, S10], ['Käthe', 29.91, S11], ['Hochzeit', 31.68, S12], ['Chefin', 34.56, S13], ['Berlin', 38.9, S14],
  ['Dunkle Zeit', 42.94, S15], ['Ausweise', 45.96, S16], ['Tribüne', 50.52, S17], ['Schnellster', 52.82, S18], ['Owens', 54.59, S19], ['Koffer', 57.59, S20],
  ['Überreden', 61.35, S21], ['Sieg', 64.43, S22], ['Gold', 65.62, S23], ['Welt', 69.76, S24],
];
export const TOTAL2V2 = 74.9;
const PAPER = new Set(['Register', 'Skizze', 'Hochzeit', 'Ausweise']);
export const Teil2v2: React.FC = () => {
  void interpolate;
  return <AbsoluteFill style={{background: '#000'}}>{KAP.map(([name, from, C], i) => {
    const to = i + 1 < KAP.length ? KAP[i + 1][1] : TOTAL2V2;
    return <Sequence key={name} name={name} from={Math.round(from * FPS)} durationInFrames={Math.round(to * FPS) - Math.round(from * FPS)}><C d={to - from} />
      {name !== 'Kapitel II' && <><TopDark /><Dust n={PAPER.has(name) ? 12 : 18} /><Vignette /><Watermark /></>}</Sequence>;
  })}</AbsoluteFill>;
};
