// Part 6, new style: Kapitel VI "Derselbe Friedhof" + Final (recap and question)
import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame} from 'remotion';
import './fonts';
import {Adult, Bubble, INK} from './art';
import {Candle, Dust, Vignette} from './sets';
import {Desk, Pitch, Shoe, Washroom} from './sets2';
import {FactoryFront} from './sets3';
import {Bunker} from './sets4';
import {Fx} from './Gancho2';
import {Corner, Label, SilDefs} from './Gancho3';
import {Figure, OldTownMap} from './fx2';
import {WorldMap} from './maps';
import {FPS, Polaroid, Svg, TopDark, useIn, usePop, useT, Watermark} from './Video';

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
    <div style={{opacity: a, fontFamily: 'Oswald', fontWeight: 500, letterSpacing: 10, fontSize: 30, color: '#b8ab8e'}}>KAPITEL VI</div>
    <div style={{opacity: b, translate: `0px ${(1 - b) * 14}px`, fontFamily: 'Pirata One', fontSize: 110, color: '#f1e8d4', marginTop: 6}}>Derselbe Friedhof</div>
  </AbsoluteFill>;
};
const Brothers: React.FC = () => <Svg><FactoryFront k={1} />
  <g transform="translate(800 1060)"><Adult who="adi" outfit="apron" face={{mouth: 'grin', look: 6}} /></g>
  <g transform="translate(1120 1060)"><g transform="scale(-1 1)"><Adult who="rudolf" face={{mouth: 'grin', look: -6}} /></g></g>
  <g stroke={INK} strokeWidth={4}><path d="M870 690 Q960 660 1050 690" fill="none" stroke="#e9b991" strokeWidth={34} strokeLinecap="round" /><circle cx={960} cy={672} r={34} fill="#e9b991" /></g></Svg>;
const SignFront: React.FC<{text: string; color: string; grow: number}> = ({text, color, grow}) => <g><FactoryFront k={0} />
  <g transform={`translate(960 ${480}) scale(${0.6 + 0.4 * grow})`} stroke={INK} strokeWidth={6}><rect x={-470} y={-50} width={940} height={130} rx={8} fill={color} /><text y={52} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={96} letterSpacing={10} fill="#f1e8d4" stroke="none">{text}</text></g></g>;
// a quiet cemetery at dusk; two graves; `far` pushes them apart
export const Cemetery: React.FC<{far?: number; gray?: boolean}> = ({far = 1, gray}) => {
  const gx = (s: number) => 960 + s * (260 + 520 * far);
  return <g><defs><linearGradient id="cem" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor={gray ? '#3a3a44' : '#3a3060'} /><stop offset={1} stopColor={gray ? '#8a8a90' : '#d09070'} /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#cem)" /><path d="M0 760 Q960 700 1920 760 L1920 1080 L0 1080Z" fill={gray ? '#4a4a48' : '#4a5a3a'} />
    {[180, 520, 1400, 1760].map((x, i) => <g key={i} stroke={INK} strokeWidth={5}><rect x={x - 12} y={560} width={24} height={200} fill="#3a2a20" /><ellipse cx={x} cy={520} rx={90} ry={130} fill={gray ? '#3a4038' : '#2e4a30'} /></g>)}
    {[-1, 1].map((s) => <g key={s} transform={`translate(${gx(s)} 860)`} stroke={INK} strokeWidth={6}>
      <path d="M-90 0 L-90 -170 Q0 -260 90 -170 L90 0Z" fill="#9a9a96" /><rect x={-120} y={0} width={240} height={40} fill="#7a7a76" />
      <text y={-110} textAnchor="middle" fontFamily="Lora" fontWeight={700} fontSize={34} fill="#3a3a38" stroke="none">{s < 0 ? 'ADOLF' : 'RUDOLF'}</text>
      <text y={-70} textAnchor="middle" fontFamily="Lora" fontSize={26} fill="#3a3a38" stroke="none">DASSLER</text></g>)}</g>;
};
const Hands: React.FC<{k: number}> = ({k}) => { const lx = -260 + 300 * k, rx = 260 - 300 * k;
  return <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <g transform={`translate(${lx} 0)`}><path d="M-100 560 L700 560 L700 690 L-100 690Z" fill="#2f6bd0" />
      <path d="M700 570 Q800 540 880 580 L940 600 Q960 620 930 640 L860 650 Q820 700 740 690 L700 680Z" fill="#e9b991" /></g>
    <g transform={`translate(${rx} 0)`}><path d="M2020 560 L1220 560 L1220 690 L2020 690Z" fill="#d0262b" />
      <path d="M1220 570 Q1120 545 1040 585 L980 610 Q965 630 995 645 L1060 650 Q1100 700 1180 690 L1220 680Z" fill="#d8a882" />
      {k > 0.95 && <path d="M1000 600 Q960 590 930 610" fill="none" strokeWidth={5} />}</g></g>; };
// 1 the years pass
const S1: React.FC<P> = ({d}) => { const t = useT(); const y = Math.round(interpolate(t, [0, d], [1955, 1973], {extrapolateRight: 'clamp'}));
  return <Fx d={d} at={[960, 540]} push={0.08} whip={1}><Svg><rect width={1920} height={1080} fill="#1a1620" /><Pop text={`${y}`} x={960} y={640} at={0} size={300} rot={0} /></Svg></Fx>; };
// 2 adidas huge, PUMA too
const S2: React.FC<P> = ({d}) => { const g = useIn(0.1, 1.6); return <Fx d={d} push={0.06}><Svg>
  <svg x={0} y={0} width={960} height={1080} viewBox="480 0 960 1080"><SignFront text="adidas" color="#2f3a5a" grow={g} /></svg>
  <svg x={960} y={0} width={960} height={1080} viewBox="480 0 960 1080"><SignFront text="PUMA" color="#a3262c" grow={g} /></svg>
  <line x1={960} y1={0} x2={960} y2={1080} stroke={INK} strokeWidth={12} /><Pop text="RIESIG." x={960} y={900} at={0.8} size={120} rot={0} /></Svg></Fx>; };
// 3 two world brands from one laundry room
const Laundry: React.FC = () => <svg viewBox="460 340 1000 740" preserveAspectRatio="xMidYMid slice"><Washroom k={0} /></svg>;
const S3: React.FC<P> = ({d}) => { const p = usePop(0.6, 12); return <Fx d={d} at={[960, 540]} push={0.08}><Svg><WorldMap k={1} /><rect width={1920} height={1080} fill="#000" opacity={0.2} />
  <Polaroid x={960} y={-500 + 1040 * p} rot={-4} scale={0.9} caption="Die Waschküche"><Laundry /></Polaroid></Svg></Fx>; };
// 4 1974 Rudolf dies
const Memorial: React.FC<{who: 'rudolf' | 'adi'; caption: string}> = ({who, caption}) => <Svg><rect width={1920} height={1080} fill="#121016" />
  <Polaroid x={960} y={470} rot={-2} caption={caption}><svg viewBox="560 200 800 800" preserveAspectRatio="xMidYMid slice"><rect x={0} y={0} width={1920} height={1080} fill="#8a8478" /><g transform="translate(960 1150) scale(1.3)"><Adult who={who} outfit="suit" face={{mouth: 'flat', look: 0}} /></g></svg></Polaroid>
  <rect width={1920} height={1080} fill="#000" opacity={0.15} /><Candle x={1460} y={820} r={340} /><rect x={1442} y={836} width={36} height={120} fill="#f7f1df" stroke={INK} strokeWidth={4} /></Svg>;
const S4: React.FC<P> = ({d}) => <Fx d={d} at={[960, 520]} push={0.06} gray><Memorial who="rudolf" caption="Rudolf · † 1974" /></Fx>;
// 5 you never reconciled (callback: the crack)
const S5: React.FC<P> = ({d}) => { const k = useIn(0.05, 0.6, Easing.out(Easing.cubic));
  return <AbsoluteFill><Fx d={d} at={[960, 620]} base={1.2} push={0} gray><Brothers /></Fx>
    <Svg><path d="M960 0 L940 160 L985 300 L935 470 L990 640 L945 820 L975 1080" fill="none" stroke="#d0262b" strokeWidth={12} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
      <Pop text="NIE VERSÖHNT." x={1400} y={300} at={0.3} size={110} rot={-4} /></Svg></AbsoluteFill>; };
// 6 four years later, 6 Sept 1978, you die
const S6: React.FC<P> = ({d}) => <Fx d={d} at={[960, 520]} push={0.06} gray><Memorial who="adi" caption="Adi · † 6.9.1978" /></Fx>;
// 7 Käthe takes over the company (callback: the dashed sign is now real)
const S7: React.FC<P> = ({d}) => { const p = usePop(0.2, 12); return <Fx d={d} at={[960, 600]} push={0.08} flash><Svg><Washroom k={1} />
  <g transform="translate(1000 1040)"><Adult who="kaethe" outfit="suit" face={{mouth: 'smile', look: 0}} /></g>
  {p > 0.01 && <g transform={`translate(1000 200) scale(${p})`} stroke={INK} strokeWidth={6}><rect x={-260} y={-60} width={520} height={110} rx={10} fill="#2f3a5a" /><text y={20} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={64} fill="#f1e8d4" stroke="none" letterSpacing={6}>DIE CHEFIN</text></g>}</Svg></Fx>; };
// 8 buried in the same cemetery
const S8: React.FC<P> = ({d}) => <Fx d={d} at={[960, 640]} push={0.08} whip={-1}><Svg><Cemetery far={0.25} /><Corner text="HERZOGENAURACH · FRIEDHOF" /></Svg></Fx>;
// 9 as far apart as possible
export const S9: React.FC<P> = ({d}) => { const f = useIn(0.1, 1.6, Easing.inOut(Easing.cubic)); const a = useIn(1.4, 2.0);
  return <Fx d={d} at={[960, 640]} base={1.12} push={-0.04}><Svg><Cemetery far={0.25 + 0.75 * f} />
    <g opacity={a} stroke="#fff" strokeWidth={6} fill="none"><path d={`M${960 - (260 + 520) + 120} 700 L${960 + 780 - 120} 700`} strokeDasharray="20 12" />
      <path d="M300 680 l-30 20 l30 20 M1620 680 l30 20 l-30 20" /></g><Pop text="SO WEIT WIE MÖGLICH" x={960} y={600} at={1.5} size={80} rot={0} /></Svg></Fx>; };
// 10 only in 2009 ...
const S10: React.FC<P> = ({d}) => <Fx d={d} at={[960, 540]} push={0.08} flash><Svg><Pitch rain={false} /><rect width={1920} height={1080} fill="#ffe7a0" opacity={0.12} /><Pop text="2009" x={960} y={560} at={0.05} size={300} rot={0} /></Svg></Fx>;
// 11 employees of adidas and PUMA play football together
const S11: React.FC<P> = ({d}) => { const t = useT(); const bx = 960 + Math.sin(t * 2.4) * 520, by = 860 - Math.abs(Math.sin(t * 4.8)) * 140;
  return <Fx d={d} at={[960, 700]} push={0.06} whip={1}><Svg><Pitch rain={false} />
    {[0, 1, 2, 3, 4, 5].map((i) => { const x = 260 + i * 280 + Math.sin(t * 1.5 + i) * 60; return <g key={i} transform={`translate(${x} 960) scale(${i % 2 ? -1 : 1} 1)`}><Figure ph={t * 9 + i} s={0.55} color={i % 2 ? '#a3262c' : '#2f3a8a'} /></g>; })}
    <circle cx={bx} cy={by} r={24} fill="#f4f4f4" stroke={INK} strokeWidth={5} /><Label text="ADIDAS + PUMA" x={960} y={200} tx={960} ty={680} at={0.3} /></Svg></Fx>; };
// 12 mixed teams
const S12: React.FC<P> = ({d}) => <Fx d={d} at={[960, 600]} base={1.2} push={0.06}><Svg><Pitch rain={false} />
  {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${520 + i * 220} 980)`}><Figure ph={0.2 + i} gait="walk" s={0.55} color={i % 2 ? '#a3262c' : '#2f3a8a'} /></g>)}
  <Pop text="GEMISCHT" x={960} y={330} at={0.1} size={120} rot={0} /></Svg></Fx>;
// 13 a game for peace (handshake)
const S13: React.FC<P> = ({d}) => { const k = useIn(0.1, 0.8, Easing.out(Easing.cubic)); return <Fx d={d} at={[960, 600]} push={0.08} flash={false}><Svg><rect width={1920} height={1080} fill="#2a2a34" /><ellipse cx={960} cy={620} rx={700} ry={400} fill="#ffe7a0" opacity={0.15} />
  <Hands k={k} /><Pop text="FÜR DEN FRIEDEN" x={960} y={300} at={0.6} size={100} rot={0} /></Svg></Fx>; };
// 14 you two didn't make it
const S14: React.FC<P> = ({d}) => <Fx d={d} at={[960, 640]} push={0.08} gray><Svg><Cemetery far={1} gray /></Svg></Fx>;
// 15 but your town did (the split heals)
const S15: React.FC<P> = ({d}) => <Fx d={d} push={0.08} flash><Svg><OldTownMap split={1 - useIn(0.2, 1.6, Easing.inOut(Easing.cubic))} /><Pop text="ABER EURE STADT SCHON." x={960} y={980} at={0.6} size={80} rot={0} /></Svg></Fx>;
// 16 one life
const S16: React.FC<P> = ({d}) => <Fx d={d} push={0.06}><Svg><rect width={1920} height={1080} fill="#0c0b0e" /><Pop text="EIN LEBEN." x={960} y={580} at={0} size={170} rot={0} /></Svg></Fx>;
// 17 you started in a laundry room
const S17: React.FC<P> = ({d}) => { const p = usePop(0.05, 12); return <Fx d={d} at={[960, 520]} push={0.08} whip={1}><Svg><Desk><Polaroid x={0} y={-900 + 900 * p} rot={-4} caption="Die Waschküche · 1920"><Laundry /></Polaroid></Desk></Svg></Fx>; };
// 18 you put the fastest man in the world in your shoes
const S18: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 640]} push={0.08} whip={-1}><Svg>
  <defs><linearGradient id="spo6" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#2a2a5a" /><stop offset={1} stopColor="#ff9a4a" /></linearGradient></defs>
  <rect width={1920} height={1080} fill="url(#spo6)" /><rect y={880} width={1920} height={200} fill="#14101a" />
  <g transform={`translate(${200 + t * 650} 890)`}><Figure ph={t * 11} s={0.9} color="#14101a" /></g><Corner text="BERLIN · 1936" /></Svg></Fx>; };
// 19 you screwed the studs on for world champions
const S19: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 760]} base={1.1} push={0.1} whip={1}><Svg><Pitch rain />
  {[0, 1, 2].map((i) => <g key={i} transform={`translate(${520 + i * 440} ${880 - Math.abs(Math.sin(t * 5 + i)) * 30})`}><Shoe x={0} y={0} s={1.2} kind="boot" stripes={3} /></g>)}<Corner text="BERN · 1954" /></Svg></Fx>; };
// 20 but with your own brother you never made peace again (callback: hook silhouettes)
const S20: React.FC<P> = ({d}) => { const s = useIn(0, d); return <Fx d={d} at={[960, 640]} push={0.12}><Svg><SilDefs />
  <defs><linearGradient id="sun6" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#2a1a4a" /><stop offset={0.55} stopColor="#d4604a" /><stop offset={1} stopColor="#ffb85a" /></linearGradient></defs>
  <rect width={1920} height={1080} fill="url(#sun6)" /><circle cx={960} cy={700 + s * 60} r={170} fill="#ffe0a0" />
  <path d="M0 820 L1920 820 L1920 1080 L0 1080Z" fill="#1a1426" /><path d="M820 820 Q960 900 900 1080 L1060 1080 Q1020 900 1100 820Z" fill="#6f9fb4" opacity={0.55} />
  <g transform="translate(520 830) scale(0.8)" filter="url(#sil)"><Adult who="adi" outfit="suit" /></g><g transform="translate(1400 830) scale(0.8)" filter="url(#sil)"><Adult who="rudolf" /></g></Svg></Fx>; };
// 21 and it all began with a sentence in a bunker
const S21: React.FC<P> = ({d}) => { const t = useT(); const p = usePop(0.4); return <Fx d={d} at={[900, 420]} base={1.05} push={0.08}><Svg><Bunker t={t} />
  <g transform="translate(700 1080)"><Adult who="adi" face={{mouth: 'frown', brow: 'angry', look: 10}} /></g>
  {p > 0.01 && <Bubble text="Die verdammten Schweine …" x={1240} y={460} w={560} tail={[-260, 60]} scale={p * 0.9} />}</Svg></Fx>; };
// 22 maybe.
const S22: React.FC<P> = ({d}) => { const t = useT(); return <AbsoluteFill><Fx d={d} at={[900, 420]} base={1.1} push={0} gray><Svg><Bunker t={t} />
  <g transform="translate(700 1080)"><Adult who="adi" face={{mouth: 'frown', brow: 'angry', look: 10}} /></g></Svg></Fx>
  <Svg><Pop text="VIELLEICHT." x={1300} y={560} at={0.05} size={130} rot={-6} /></Svg></AbsoluteFill>; };
// 23 so you tell me
const S23: React.FC<P> = ({d}) => { const f = useCurrentFrame(); return <Fx d={d} push={0.05}><Svg><rect width={1920} height={1080} fill="#16141c" />
  <Pop text="SAG DU ES MIR." x={960} y={330} at={0} size={110} rot={0} />
  <rect x={460} y={520} width={1000} height={130} rx={20} fill="#2a2834" /><rect x={500} y={560} width={6} height={56} fill="#fff" opacity={f % 30 < 15 ? 1 : 0} /></Svg></Fx>; };
// 24 did Adi really say that sentence? (+ end card)
const S24: React.FC<P> = ({d}) => { const t = useT(); const ans = ['JA', 'NEIN', 'VIELLEICHT'];
  const e = useIn(d - 3.0, d - 2.4), o = useIn(d - 0.6, d);
  return <AbsoluteFill><Fx d={d} push={0.05}><Svg><rect width={1920} height={1080} fill="#16141c" />
    <text x={960} y={260} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={56} fill="#f1e8d4">„Die verdammten Schweine sind schon wieder da."</text>
    <Pop text="HAT ADI DAS WIRKLICH GESAGT?" x={960} y={400} at={0.05} size={80} rot={0} />
    {ans.map((a, i) => { const k = Math.max(0, Math.min(1, (t - 0.8 - i * 0.4) / 0.3)); return k > 0 ? <g key={a} transform={`translate(${560 + i * 400} 620) scale(${k})`}><rect x={-170} y={-60} width={340} height={120} rx={20} fill={['#2f6bd0', '#d0262b', '#5a5a68'][i]} />
      <text y={22} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={60} fill="#fff">{a}</text></g> : null; })}
    <text x={960} y={860} textAnchor="middle" fontFamily="Oswald" fontSize={44} fill="#b8ab8e" opacity={useIn(1.8, 2.4)}>Schreib es in die Kommentare.</text></Svg></Fx>
    <AbsoluteFill style={{background: '#0c0b0e', opacity: e, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: 'Oswald', fontWeight: 500, letterSpacing: 6, fontSize: 40, color: '#b8ab8e'}}>WAS WÄRE, WENN DU ALS</div>
      <div style={{fontFamily: 'Pirata One', fontSize: 150, color: '#f1e8d4'}}>Adi Dassler</div>
      <div style={{fontFamily: 'Oswald', fontWeight: 500, letterSpacing: 6, fontSize: 40, color: '#b8ab8e'}}>GEBOREN WÄRST?</div>
      <div style={{fontFamily: 'Oswald', fontSize: 28, color: '#8a8070', marginTop: 30}}>● @deinkanal</div></AbsoluteFill>
    <AbsoluteFill style={{background: '#000', opacity: o}} /></AbsoluteFill>; };

export const KAP: [string, number, React.FC<P>][] = [
  ['Kapitel VI', 0, () => <Card />],
  ['Jahre', 4.08, S1], ['Riesig', 5.46, S2], ['Weltmarken', 7.79, S3], ['Rudolf 1974', 11.54, S4], ['Nie versöhnt', 14.43, S5], ['Adi 1978', 16.6, S6], ['Käthe', 21.78, S7],
  ['Friedhof', 23.8, S8], ['So weit', 26.77, S9], ['2009', 29.94, S10], ['Fußball', 33.74, S11], ['Gemischt', 37.61, S12], ['Frieden', 38.95, S13], ['Nicht geschafft', 40.99, S14],
  ['Eure Stadt', 43.34, S15], ['Ein Leben', 45.79, S16], ['Waschküche', 46.8, S17], ['Owens', 49.2, S18], ['Weltmeister', 52.1, S19], ['Nie Frieden', 55.18, S20],
  ['Bunker', 58.88, S21], ['Vielleicht', 61.72, S22], ['Sag du', 63.31, S23], ['Frage', 65.26, S24],
];
export const TOTAL6V2 = 72.8;
const PAPER = new Set(['Waschküche']);
export const Teil6v2: React.FC = () => <AbsoluteFill style={{background: '#000'}}>{KAP.map(([name, from, C], i) => {
  const to = i + 1 < KAP.length ? KAP[i + 1][1] : TOTAL6V2;
  return <Sequence key={name} name={name} from={Math.round(from * FPS)} durationInFrames={Math.round(to * FPS) - Math.round(from * FPS)}><C d={to - from} />
    {name !== 'Kapitel VI' && name !== 'Frage' && <><TopDark /><Dust n={PAPER.has(name) ? 12 : 18} /><Vignette /><Watermark /></>}</Sequence>;
})}</AbsoluteFill>;
