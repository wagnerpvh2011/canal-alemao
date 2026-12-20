// Part 4, new style: Kapitel IV "Zwei Ufer"
import React from 'react';
import {AbsoluteFill, Easing, Sequence, useCurrentFrame} from 'remotion';
import './fonts';
import {Adult, INK, Stamp} from './art';
import {Dust, Vignette} from './sets';
import {Desk, Factory, Shoe, Town, Washroom} from './sets2';
import {FactoryFront, Suitcase} from './sets3';
import {Crate} from './sets4';
import {Fx} from './Gancho2';
import {Corner, Dashed, Label, Rim} from './Gancho3';
import {Figure, OldTownMap} from './fx2';
import {FPS, MarkerCircle, Svg, TopDark, useIn, usePop, useT, Watermark} from './Video';

type P = {d: number};
const Pop: React.FC<{text: string; x: number; y: number; at?: number; size?: number; color?: string; rot?: number; font?: string}> = ({text, x, y, at = 0, size = 140, color = '#fff', rot = -4, font = 'Oswald'}) => {
  const p = usePop(at, 9);
  return p > 0.01 ? <text x={x} y={y} textAnchor="middle" fontFamily={font} fontWeight={700} fontSize={size} fill={color} stroke={INK} strokeWidth={14} paintOrder="stroke" letterSpacing={3}
    transform={`translate(${x} ${y}) rotate(${rot}) scale(${p}) translate(${-x} ${-y})`}>{text}</text> : null;
};
const Card: React.FC = () => {
  const a = useIn(0.3, 1.2), b = useIn(0.9, 1.8), out = useIn(3.6, 4.05);
  return <AbsoluteFill style={{background: '#0c0b0e', alignItems: 'center', justifyContent: 'center', opacity: 1 - out}}>
    <div style={{opacity: a, fontSize: 60, color: '#c9a24a', marginBottom: 10}}>★</div>
    <div style={{opacity: a, fontFamily: 'Oswald', fontWeight: 500, letterSpacing: 10, fontSize: 30, color: '#b8ab8e'}}>KAPITEL IV</div>
    <div style={{opacity: b, translate: `0px ${(1 - b) * 14}px`, fontFamily: 'Pirata One', fontSize: 110, color: '#f1e8d4', marginTop: 6}}>Zwei Ufer</div>
  </AbsoluteFill>;
};
// a long table in a dim room, lamp above (front layer = table)
const TableRoom: React.FC<{t: number}> = ({t}) => { const sw = Math.sin(t * 1.6) * 5;
  return <g><rect width={1920} height={1080} fill="#2a2024" /><rect y={820} width={1920} height={260} fill="#1e1618" />
    <g transform={`translate(960 0) rotate(${sw})`} stroke={INK} strokeWidth={4}><line x1={0} y1={0} x2={0} y2={260} /><path d="M-90 260 L90 260 L60 320 L-60 320Z" fill="#3a3a40" /><circle cy={330} r={18} fill="#ffe7a0" /></g>
    <ellipse cx={960 + sw * 12} cy={820} rx={700} ry={150} fill="#ffe7a0" opacity={0.18} /></g>; };
const Table: React.FC<{k?: number}> = ({k = 0}) => <g stroke={INK} strokeWidth={6}><rect x={260} y={860} width={1400} height={50} fill="#6b4a30" /><path d="M260 910 L1660 910 L1620 1080 L300 1080Z" fill="#5a3c26" />
  {k > 0 && <><Shoe x={960 - 420 * k} y={858} s={0.45} kind="spike" /><Shoe x={960 + 420 * k} y={858} s={0.45} kind="work" />{[0, 1, 2].map((i) => <rect key={i} x={900 - 520 * k + i * 6} y={830 - i * 8} width={110} height={20} fill="#f1ede2" strokeWidth={3} />)}{[0, 1, 2].map((i) => <rect key={`b${i}`} x={950 + 470 * k + i * 6} y={830 - i * 8} width={110} height={20} fill="#f1ede2" strokeWidth={3} />)}</>}</g>;
const BigShoe: React.FC<{stripes?: number}> = ({stripes = 0}) => <Shoe x={960} y={660} s={2.6} kind="spike" stripes={stripes} />;

// 1 1948
const S1: React.FC<P> = ({d}) => <Fx d={d} at={[960, 520]} push={0.1} flash shake={[[0, 0.4, 14]]}><Svg><FactoryFront k={1} /><rect width={1920} height={1080} fill="#14101a" opacity={0.55} />
  <Pop text="1948" x={960} y={640} at={0.05} size={300} rot={0} /></Svg></Fx>;
// 2 one last time at one table
const S2: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 640]} push={0.1} whip={1}><Svg><TableRoom t={t} />
  <g transform="translate(420 1060)"><Adult who="adi" outfit="suit" face={{mouth: 'frown', brow: 'angry', look: 8}} /></g>
  <g transform="translate(1500 1060)"><g transform="scale(-1 1)"><Adult who="rudolf" face={{mouth: 'frown', brow: 'angry', look: 8}} /></g></g><Table />
  <Label text="EIN LETZTES MAL" x={960} y={170} tx={960} ty={330} at={0.4} /></Svg></Fx>; };
// 3 and split everything (a line down the middle of the table)
const S3: React.FC<P> = ({d}) => { const t = useT(); const k = useIn(0.1, 0.9, Easing.out(Easing.cubic));
  return <Fx d={d} at={[960, 700]} base={1.25} push={0.06} shake={[[0.9, 1.3, 10]]}><Svg><TableRoom t={t} /><Table k={useIn(0.5, 1.4, Easing.inOut(Easing.cubic))} />
    <line x1={960} y1={700} x2={960} y2={700 + 380 * k} stroke="#d0262b" strokeWidth={14} strokeLinecap="round" /></Svg></Fx>; };
// 4 the machines, the leather (crates slide to both sides of a chalk line)
export const S4: React.FC<P> = ({d}) => { const k = useIn(0.2, 1.1, Easing.inOut(Easing.cubic));
  return <Fx d={d} at={[960, 700]} push={0.08} whip={-1}><Svg><Factory /><rect width={1920} height={1080} fill="#1e1618" opacity={0.3} />
    <line x1={960} y1={780} x2={960} y2={1080} stroke="#f4f0e6" strokeWidth={10} strokeDasharray="30 20" />
    <Crate x={960 - 380 * k} y={950} s={1.2} word="MASCHINEN" /><Crate x={960 + 380 * k} y={1040} s={1.2} word="LEDER" />
    <Crate x={960 - 480 * k} y={1060} s={0.9} word="LEDER" /><Crate x={960 + 460 * k} y={900} s={0.9} word="MASCHINEN" /></Svg></Fx>; };
// 5 even the workers must choose
export const S5: React.FC<P> = ({d}) => { return <Fx d={d} at={[960, 620]} push={0.08}><Svg>
  <rect width={1920} height={1080} fill="#cfc3a8" /><rect y={880} width={1920} height={200} fill="#8a7a6a" />
  <g stroke={INK} strokeWidth={5}><rect x={180} y={300} width={320} height={110} fill="#2f6bd0" /><rect x={1420} y={300} width={320} height={110} fill="#d0262b" /></g>
  <text x={340} y={378} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={64} fill="#fff">← ADI</text><text x={1580} y={378} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={64} fill="#fff">RUDOLF →</text>
  {Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(${520 + i * 145} 890)`}><Figure ph={i * 0.9} gait="walk" s={0.55} color={['#3a3a48', '#4a3a30', '#2a3a3a'][i % 3]} /></g>)}
  <Pop text="?" x={960} y={330} at={0.4} size={200} rot={0} /></Svg></Fx>; };
// 6 Adi. Or Rudolf. (workers walk to both sides)
const S6: React.FC<P> = ({d}) => { const t = useT(); const k = useIn(0, d, Easing.in(Easing.quad));
  return <Fx d={d} at={[960, 620]} push={0.06}><Svg><rect width={1920} height={1080} fill="#cfc3a8" /><rect y={880} width={1920} height={200} fill="#8a7a6a" />
    <g stroke={INK} strokeWidth={5}><rect x={180} y={300} width={320} height={110} fill="#2f6bd0" /><rect x={1420} y={300} width={320} height={110} fill="#d0262b" /></g>
    <text x={340} y={378} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={64} fill="#fff">← ADI</text><text x={1580} y={378} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={64} fill="#fff">RUDOLF →</text>
    {Array.from({length: 7}, (_, i) => { const left = i % 2 === 0; const x = 520 + i * 145 + (left ? -1 : 1) * k * 700;
      return <g key={i} transform={`translate(${x} 890) scale(${left ? -1 : 1} 1)`}><Figure ph={t * 7 + i} gait="walk" s={0.55} color={['#3a3a48', '#4a3a30', '#2a3a3a'][i % 3]} /></g>; })}
    <line x1={960} y1={880} x2={960} y2={1080} stroke="#f4f0e6" strokeWidth={10} strokeDasharray="30 20" /></Svg></Fx>; };
// 7 Rudolf packs his things
const S7: React.FC<P> = ({d}) => { const o = 1 - useIn(0.3, 1.0); return <Fx d={d} at={[1000, 700]} base={1.3} push={0.08} whip={1}><Svg><Washroom k={1} /><rect width={1920} height={1080} fill="#1e1618" opacity={0.25} />
  <g transform="translate(1200 1040)"><g transform="scale(-1 1)"><Adult who="rudolf" face={{mouth: 'frown', brow: 'angry', look: 8}} /></g></g><Suitcase x={880} y={1010} s={1.1} open={o} /></Svg></Fx>; };
// 8 and moves to the other side of the river (map)
const S8: React.FC<P> = ({d}) => { const k = useIn(0.2, d - 0.3, Easing.inOut(Easing.cubic));
  const pts: [number, number][] = [[1050, 330], [1080, 420], [1120, 520], [1180, 640], [1240, 760]];
  const n = pts.length - 1, i = Math.min(n - 1, Math.floor(k * n)), f = k * n - i; const cx = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, cy = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f;
  return <Fx d={d} at={[1140, 540]} base={1.5} push={0.05}><Svg><OldTownMap />
    <polyline points={pts.slice(0, i + 1).map((q) => q.join(' ')).concat(`${cx} ${cy}`).join(' ')} fill="none" stroke="#d0262b" strokeWidth={8} strokeDasharray="14 10" />
    <circle cx={cx} cy={cy} r={16} fill="#d0262b" stroke={INK} strokeWidth={4} /><Label text="RUDOLF" x={1500} y={300} tx={cx + 10} ty={cy - 10} at={0.3} /></Svg></Fx>; };
// 9 the Aurach (callback: "remember this river")
const S9: React.FC<P> = ({d}) => <Fx d={d} at={[960, 980]} base={1.8} push={0.05} flash><Svg><Town /><MarkerCircle cx={960} cy={985} rx={420} ry={70} k={useIn(0.05, 0.5)} />
  <Pop text="DIE AURACH" x={960} y={820} at={0.05} size={70} /><Corner text="ERINNERST DU DICH?" /></Svg></Fx>;
// 10 there he founds his own company
const S10: React.FC<P> = ({d}) => <Fx d={d} at={[960, 560]} push={0.08} whip={-1}><Svg><FactoryFront k={0} /><rect x={490} y={420} width={940} height={130} fill="#efe4cc" />
  <g transform="translate(960 1060)"><Adult who="rudolf" face={{mouth: 'smile', look: 0}} /></g><Label text="ANDERES UFER" x={1500} y={220} tx={1250} ty={420} at={0.3} /></Svg></Fx>;
// 11 first it's called Ruda
const Sign: React.FC<{text: string; k: number; color?: string}> = ({text, k, color = '#5a2a24'}) => <g transform={`translate(960 ${-200 + 680 * k})`} stroke={INK} strokeWidth={6}>
  <line x1={-300} y1={-300} x2={-300} y2={-40} strokeWidth={4} /><line x1={300} y1={-300} x2={300} y2={-40} strokeWidth={4} />
  <rect x={-470} y={-50} width={940} height={130} rx={8} fill={color} /><text y={52} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={96} letterSpacing={14} fill="#f1e8d4" stroke="none">{text}</text></g>;
const S11: React.FC<P> = ({d}) => <Fx d={d} at={[960, 480]} push={0.08} shake={[[0.3, 0.7, 12]]}><Svg><FactoryFront k={0} /><rect x={490} y={420} width={940} height={130} fill="#efe4cc" /><Sign text="RUDA" k={usePop(0.05, 13)} /></Svg></Fx>;
// 12 then a new name: faster, wilder
const S12: React.FC<P> = ({d}) => { const t = useT(); const x = useIn(0.2, 0.8);
  return <Fx d={d} at={[960, 480]} push={0.1}><Svg><FactoryFront k={0} /><rect x={490} y={420} width={940} height={130} fill="#efe4cc" /><Sign text="RUDA" k={1} />
    <path d="M520 380 L1400 560 M1400 380 L520 560" stroke="#d0262b" strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - x} />
    {Array.from({length: 7}, (_, i) => <rect key={i} x={1920 - ((t * 2600 + i * 380) % 2400)} y={160 + i * 120} width={280} height={9} fill="#fff" opacity={0.5} />)}
    <Pop text="SCHNELLER." x={600} y={830} at={0.9} size={110} /><Pop text="WILDER." x={1350} y={900} at={1.6} size={110} rot={4} /></Svg></Fx>; };
// 13 PUMA (plain word, no logo)
export const S13: React.FC<P> = ({d}) => <Fx d={d} at={[960, 480]} push={0.1} flash shake={[[0, 0.4, 16]]}><Svg><FactoryFront k={0} /><rect x={490} y={420} width={940} height={130} fill="#efe4cc" /><Sign text="PUMA" k={1} color="#a3262c" /></Svg></Fx>;
// 14 and you?
const S14: React.FC<P> = ({d}) => <Fx d={d} at={[960, 470]} push={0.06} whip={1}><Svg><rect width={1920} height={1080} fill="#1a2030" /><ellipse cx={960} cy={560} rx={700} ry={520} fill="#6a9ad0" opacity={0.22} />
  <Rim c="#a0c8ff"><g transform="translate(960 1720) scale(2.6)"><Adult who="adi" outfit="suit" face={{mouth: 'flat', brow: 'up', look: 0}} /></g></Rim></Svg></Fx>;
// 15 your nickname: Adi
const S15: React.FC<P> = ({d}) => <Fx d={d} at={[960, 540]} push={0.08} whip={-1}><Svg><Desk>
  <text x={0} y={60} textAnchor="middle" fontFamily="Permanent Marker" fontSize={300} fill="#2a2420" opacity={useIn(0.1, 0.5)}>Adi</text></Desk>
  <Label text="SPITZNAME" x={1500} y={220} tx={1080} ty={460} at={0.5} /></Svg></Fx>;
// 16 the first syllable of your surname: Das
const S16: React.FC<P> = ({d}) => { const f = useIn(1.0, 1.6), k = useIn(1.2, 1.8);
  return <Fx d={d} at={[960, 540]} push={0.08}><Svg><Desk>
    <text x={0} y={60} textAnchor="middle" fontFamily="Permanent Marker" fontSize={230} fill="#2a2420"><tspan>Das</tspan><tspan opacity={1 - f * 0.8}>sler</tspan></text>
    <MarkerCircle cx={-150} cy={-15} rx={230} ry={140} k={k} /></Desk></Svg></Fx>; };
// 17 on 18 August 1949 you register your company
const S17: React.FC<P> = ({d}) => { const s = useIn(2.6, 2.9); return <Fx d={d} at={[960, 540]} push={0.06} whip={1}><Svg><Desk>
  <text x={0} y={-300} textAnchor="middle" fontFamily="Pirata One" fontSize={72} fill="#2a2420">Handelsregister</text>
  <text x={-460} y={-180} fontFamily="Lora" fontSize={40} fill="#3a2a1a">Firma:</text>
  <text x={-460} y={-110} fontFamily="Lora" fontWeight={700} fontSize={64} fill="#2a2420">Adolf Dassler – adidas</text>
  <text x={-460} y={-30} fontFamily="Lora" fontSize={38} fill="#3a2a1a">Sitz: Herzogenaurach</text>
  {Array.from({length: 4}, (_, i) => <line key={i} x1={-460} x2={460} y1={40 + i * 50} y2={40 + i * 50} stroke="#8c826d" strokeWidth={6} />)}</Desk>
  {s > 0.01 && <Stamp text="18. AUG. 1949" x={1300} y={800} scale={(2.2 - 1.2 * s) * 0.8} rot={-10} size={64} />}<Corner text="18. AUGUST 1949" /></Svg></Fx>; };
// 18 adidas (plain lowercase word, no logo)
export const S18: React.FC<P> = ({d}) => <Fx d={d} at={[960, 540]} push={0.1} flash shake={[[0, 0.35, 14]]}><Svg><rect width={1920} height={1080} fill="#14141c" />
  <Pop text="adidas" x={960} y={620} at={0} size={260} rot={0} /></Svg></Fx>;
// 19 a mark you can recognise from far away (dashed stripes appear)
const S19: React.FC<P> = ({d}) => { const k = useIn(1.2, 2.2); return <Fx d={d} at={[960, 560]} push={0.08} whip={-1}><Svg><rect width={1920} height={1080} fill="#e9dfc4" /><BigShoe />
  <g transform="translate(960 660) scale(2.6)"><Dashed k={k}>{[0, 1, 2].map((i) => <path key={i} d={`M${-30 + i * 34} -14 L${10 + i * 34} -96 L${30 + i * 34} -92 L${-8 + i * 34} -14Z`} />)}</Dashed></g>
  <Label text="VON WEITEM ERKENNBAR" x={520} y={200} tx={900} ty={420} at={0.4} /></Svg></Fx>; };
// 20 three stripes
const S20: React.FC<P> = ({d}) => { const o = useIn(d - 1.0, d); return <Fx d={d} at={[1010, 540]} base={1.2} push={0.12} flash shake={[[0, 0.4, 12]]}><Svg><rect width={1920} height={1080} fill="#e9dfc4" /><BigShoe stripes={3} />
  <Pop text="DREI STREIFEN" x={960} y={340} at={0.1} size={120} rot={0} /><rect width={1920} height={1080} fill="#000" opacity={o} /></Svg></Fx>; };

export const KAP: [string, number, React.FC<P>][] = [
  ['Kapitel IV', 0, () => <Card />],
  ['1948', 4.08, S1], ['Tisch', 6.11, S2], ['Teilen', 8.41, S3], ['Maschinen', 10.0, S4], ['Arbeiter', 11.84, S5], ['Adi oder Rudolf', 14.55, S6], ['Packen', 16.39, S7],
  ['Andere Seite', 18.14, S8], ['Aurach', 21.04, S9], ['Eigene Firma', 22.23, S10], ['Ruda', 24.37, S11], ['Wilder', 25.87, S12], ['Puma', 29.6, S13], ['Und du', 31.08, S14],
  ['Adi', 31.97, S15], ['Das', 34.3, S16], ['Register', 37.14, S17], ['adidas', 42.38, S18], ['Zeichen', 43.32, S19], ['Streifen', 47.43, S20],
];
export const TOTAL4V2 = 51.1;
const PAPER = new Set(['Adi', 'Das', 'Register']);
export const Teil4v2: React.FC = () => { void useCurrentFrame;
  return <AbsoluteFill style={{background: '#000'}}>{KAP.map(([name, from, C], i) => {
    const to = i + 1 < KAP.length ? KAP[i + 1][1] : TOTAL4V2;
    return <Sequence key={name} name={name} from={Math.round(from * FPS)} durationInFrames={Math.round(to * FPS) - Math.round(from * FPS)}><C d={to - from} />
      {name !== 'Kapitel IV' && <><TopDark /><Dust n={PAPER.has(name) ? 12 : 18} /><Vignette /><Watermark /></>}</Sequence>;
  })}</AbsoluteFill>; };
