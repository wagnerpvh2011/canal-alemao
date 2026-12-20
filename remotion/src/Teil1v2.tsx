// Part 1, new style: approved hook (Gancho3) + Kapitel I "Die Waschküche" with reference-style camera language
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, Sequence, useCurrentFrame} from 'remotion';
import './fonts';
import {Adult, Bubble, INK, Kid} from './art';
import {Candle, ClockHands, Crib, Dust, Vignette} from './sets';
import {BakeryFront, BakeryInside, Bench, Bulb, Clockwork, ClosedGate, Dough, Factory, Hammer, Parlour, Shoe, Thought, Town, Trench, Washroom} from './sets2';
import {Fx, X} from './Gancho2';
import {Figure, OldTownMap} from './fx2';
import {City, Corner, Label, NightNursery, PovSew, Rim, SHOTS_G3, SilDefs} from './Gancho3';
import {FPS, MarkerCircle, Svg, TopDark, useIn, usePop, useT, Watermark} from './Video';

type P = {d: number};
const ADI = '#5d6f8f', RUDI = '#6a4a2e';
const Pop: React.FC<{text: string; x: number; y: number; at?: number; size?: number; color?: string; rot?: number}> = ({text, x, y, at = 0, size = 140, color = '#fff', rot = -4}) => {
  const p = usePop(at, 9);
  return p > 0.01 ? <text x={x} y={y} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={size} fill={color} stroke={INK} strokeWidth={14} paintOrder="stroke" letterSpacing={3}
    transform={`translate(${x} ${y}) rotate(${rot}) scale(${p}) translate(${-x} ${-y})`}>{text}</text> : null;
};
const Split: React.FC<{left: React.ReactNode; right: React.ReactNode}> = ({left, right}) => <>
  <svg x={0} y={0} width={960} height={1080} viewBox="480 0 960 1080">{left}</svg>
  <svg x={960} y={0} width={960} height={1080} viewBox="480 0 960 1080">{right}</svg>
  <line x1={960} y1={0} x2={960} y2={1080} stroke={INK} strokeWidth={12} /></>;

const Card: React.FC = () => {
  const a = useIn(0.3, 1.2), b = useIn(0.9, 1.8), out = useIn(3.6, 4.05);
  return <AbsoluteFill style={{background: '#0c0b0e', alignItems: 'center', justifyContent: 'center', opacity: 1 - out}}>
    <div style={{opacity: a, fontSize: 60, color: '#c9a24a', marginBottom: 10}}>★</div>
    <div style={{opacity: a, fontFamily: 'Oswald', fontWeight: 500, letterSpacing: 10, fontSize: 30, color: '#b8ab8e'}}>KAPITEL I</div>
    <div style={{opacity: b, translate: `0px ${(1 - b) * 14}px`, fontFamily: 'Pirata One', fontSize: 110, color: '#f1e8d4', marginTop: 6}}>Die Waschküche</div>
  </AbsoluteFill>;
};

// 1 born, 3 Nov 1900
const S1: React.FC<P> = ({d}) => <Fx d={d} at={[960, 720]} base={1.6} push={0.08}><Svg><SilDefs /></Svg><NightNursery />
  <Svg><Corner text="3. NOVEMBER 1900" /><Label text="DU" x={1330} y={330} tx={1060} ty={560} at={0.4} /></Svg></Fx>;
// 2 Herzogenaurach, Franken
const S2: React.FC<P> = ({d}) => <Fx d={d} at={[960, 500]} push={0.1} whip={1}><Svg><Town /><City name="HERZOGENAURACH" sub="FRANKEN · 1900" x={960} y={170} at={0.15} /></Svg></Fx>;
// 3 the river Aurach, from above
const S3: React.FC<P> = ({d}) => { const p = useIn(0, d, Easing.inOut(Easing.sin)); return <Fx d={d} at={[500 + 900 * p, 560]} base={1.5} push={0.02}><Svg><OldTownMap />
  <Label text="DIE AURACH" x={760} y={240} tx={880} ty={505} at={0.9} /></Svg></Fx>; };
// 4 remember this river
const S4: React.FC<P> = ({d}) => <Fx d={d} at={[960, 1060]} base={1.8} push={0.06} flash><Svg><Town /><MarkerCircle cx={960} cy={985} rx={420} ry={70} k={useIn(0.1, 0.7)} />
  <Pop text="MERK DIR DIESEN FLUSS" x={960} y={830} at={0.15} size={60} /></Svg></Fx>;
// 5 fourth child of Christoph and Pauline
const S5: React.FC<P> = ({d}) => <Fx d={d} at={[960, 700]} push={0.08} whip={-1}><Svg><Parlour />
  <g transform="translate(420 1000)"><Adult who="christoph" face={{mouth: 'smile'}} /></g>
  <g transform="translate(1500 1000)"><Adult who="mother" face={{mouth: 'smile'}} /></g>
  {[[690, '#8a4a5a'], [1230, RUDI], [1340, '#8a7a4a']].map(([x, o], i) => <g key={i} transform={`translate(${x} 1000) scale(0.7)`}><Kid age="kid" outfit={o as string} face={{mouth: 'smile', look: (i - 1) * 4}} /></g>)}
  <Crib x={960} y={1000} /><g transform="translate(960 830) scale(0.95)"><Kid age="baby" face={{mouth: 'o'}} /></g><Crib x={960} y={1000} front />
  <Label text="CHRISTOPH" x={300} y={170} tx={400} ty={420} at={0.3} /><Label text="PAULINE" x={1640} y={170} tx={1520} ty={420} at={0.8} />
  <Label text="KIND NR. 4: DU" x={960} y={290} tx={960} ty={600} at={1.6} /></Svg></Fx>;
// 6 father works in a shoe factory
const S6: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 640]} push={0.1} whip={1}><Svg><Factory /><Bench x={960} y={780} w={700} /><Shoe x={900} y={775} s={0.6} kind="work" /><Hammer x={1020} y={740} t={t} />
  <g transform="translate(1250 1060)"><Adult who="christoph" outfit="apron" face={{mouth: 'flat', look: -6}} /></g>
  <Label text="PAPA" x={1560} y={300} tx={1290} ty={560} at={0.3} /><Corner text="SCHUHFABRIK · HERZOGENAURACH" /></Svg></Fx>; };
// 7 the house smells of leather
const S7: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 760]} base={1.4} push={0.08}><Svg><Parlour />
  {[0, 1, 2].map((i) => <Shoe key={i} x={640 + i * 150} y={900} s={0.5} kind="work" color={['#6b4128', '#8a5a3a', '#5a3a24'][i]} />)}
  {[0, 1, 2, 3].map((i) => <path key={i} d={`M${640 + i * 110} 860 q30 -60 0 -120 q-30 -60 0 -120`} fill="none" stroke="#a0703a" strokeWidth={10} strokeLinecap="round" opacity={0.6} transform={`translate(${Math.sin(t * 3 + i) * 12} ${-((t * 60 + i * 40) % 80)})`} />)}
  <g transform="translate(1250 1000) scale(0.9)"><Kid age="kid" outfit={ADI} face={{mouth: 'smile', closed: true}} /></g>
  <Pop text="LEDER" x={900} y={420} at={0.3} size={110} color="#e9c08a" /></Svg></Fx>; };
// 8 everyone calls you Adi
const S8: React.FC<P> = ({d}) => { const a = usePop(0.15), b = usePop(0.4), c = usePop(0.65);
  return <Fx d={d} at={[960, 760]} base={1.9} push={0.06} flash><Svg><Parlour /><g transform="translate(960 1000)"><Kid age="kid" outfit={ADI} face={{mouth: 'smile', look: 0}} /></g>
    {a > 0.01 && <Bubble text="Adi!" x={640} y={520} w={160} tail={[90, 60]} scale={a * 0.7} />}{b > 0.01 && <Bubble text="Adi!" x={1280} y={480} w={160} tail={[-90, 70]} scale={b * 0.7} />}
    {c > 0.01 && <Bubble text="Adi!" x={960} y={400} w={160} tail={[0, 80]} scale={c * 0.7} />}</Svg></Fx>; };
// 9 Rudolf is your opposite
const S9: React.FC<P> = ({d}) => <Fx d={d} push={0.06} whip={1}><Svg><Split
  left={<><Parlour /><g transform="translate(960 1000) scale(1.1)"><Kid age="kid" outfit={RUDI} face={{mouth: 'grin', look: 6}} /></g></>}
  right={<><Parlour /><g transform="translate(960 1000) scale(1.1)"><Kid age="kid" outfit={ADI} face={{mouth: 'flat', look: -6}} /></g></>} />
  <Label text="RUDOLF" x={480} y={200} tx={480} ty={560} at={0.2} /><Label text="DU" x={1440} y={200} tx={1440} ty={560} at={0.6} /></Svg></Fx>;
// 10 he talks, you're silent
const S10: React.FC<P> = ({d}) => { const a = usePop(0.1), b = usePop(0.8);
  return <Fx d={d} push={0.05}><Svg><Split
    left={<><Parlour /><g transform="translate(960 1000) scale(1.1)"><Kid age="kid" outfit={RUDI} face={{mouth: 'open', look: 6, brow: 'up'}} /></g>{a > 0.01 && <Bubble text="Bla bla bla!" x={980} y={360} w={340} tail={[0, 90]} scale={a * 0.9} />}</>}
    right={<><Parlour /><g transform="translate(960 1000) scale(1.1)"><Kid age="kid" outfit={ADI} face={{mouth: 'flat', look: -6}} /></g>{b > 0.01 && <Bubble text="…" x={940} y={360} w={140} tail={[0, 90]} scale={b * 0.9} />}</>} /></Svg></Fx>; };
// 11 he laughs loud, you take things apart
const S11: React.FC<P> = ({d}) => { const t = useT(); const sp = useIn(0.9, 1.6);
  return <Fx d={d} push={0.05} shake={[[0.1, 0.5, 8]]}><Svg><Split
    left={<><Parlour /><g transform="translate(960 1000) scale(1.1)"><Kid age="kid" outfit={RUDI} face={{mouth: 'open', closed: true}} /></g><Pop text="HAHA!" x={960} y={330} at={0.05} size={120} /></>}
    right={<><rect x={0} width={1920} height={1080} fill="#4a3324" /><g transform="translate(960 600) scale(0.9)"><Clockwork spread={sp} t={t} /></g></>} /></Svg></Fx>; };
// 12 and back together
const S12: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 560]} base={1.2} push={0.05}><Svg><rect width={1920} height={1080} fill="#4a3324" />
  <g transform="translate(960 560)"><Clockwork spread={1 - useIn(0, 0.9, Easing.out(Easing.cubic))} t={t} /></g></Svg></Fx>; };
// 13 parents want something safe (low angle POV of the boy)
const S13: React.FC<P> = ({d}) => <Fx d={d} at={[960, 420]} base={1.0} push={0.06} whip={-1}><Svg><rect width={1920} height={1080} fill="#c9b28a" />
  <g transform="translate(640 1500) scale(1.9)"><Adult who="christoph" face={{mouth: 'flat', look: 4, brow: 'calm'}} /></g>
  <g transform="translate(1300 1500) scale(1.9)"><Adult who="mother" face={{mouth: 'flat', look: -4}} /></g>
  <Label text="ETWAS SICHERES" x={960} y={150} tx={960} ty={330} at={0.5} /></Svg></Fx>;
// 14 so you become a baker
const S14: React.FC<P> = ({d}) => <Fx d={d} at={[960, 640]} push={0.1} whip={1} flash><Svg><BakeryFront />
  <g transform="translate(960 1000) scale(0.95)"><Adult who="adi" outfit="baker" face={{mouth: 'flat', look: 0}} /></g><Pop text="BÄCKER" x={960} y={260} at={0.2} size={120} /></Svg></Fx>;
// 15 every morning before sunrise: knead
const S15: React.FC<P> = ({d}) => { const t = useT(); const m = Math.floor(interpolate(t, [0, d], [0, 28])); return <Fx d={d} at={[800, 680]} base={1.2} push={0.08}><Svg><BakeryInside /><rect width={1920} height={1080} fill="#0d1230" opacity={0.35} />
  <g transform="translate(760 1000) scale(0.95)"><Adult who="adi" outfit="baker" face={{mouth: 'flat', closed: Math.sin(t * 2) > 0.6, look: 6}} /></g><Dough x={760} y={760} t={t} />
  <g transform="translate(1420 300)"><circle r={120} fill="#f4ecd8" stroke={INK} strokeWidth={6} /><ClockHands h={4} m={m} /></g>
  <Pop text={`04:${String(m).padStart(2, '0')}`} x={1420} y={530} at={0.1} size={70} rot={0} /></Svg></Fx>; };
// 16 but in your head? no bread rolls
const Roll: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={5}><ellipse rx={80} ry={50} fill="#d79a4a" /><path d="M-40 -30 q40 30 80 0" fill="none" /></g>;
const BakerHead: React.FC = () => <><BakeryInside /><g transform="translate(700 1580) scale(1.8)"><Adult who="adi" outfit="baker" face={{mouth: 'flat', look: 8, brow: 'up'}} /></g></>;
const S16: React.FC<P> = ({d}) => { const p = usePop(0.1), xk = useIn(0.7, 1.3); return <Fx d={d} at={[960, 500]} push={0.06} whip={-1}><Svg><BakerHead />
  {p > 0.01 && <Thought x={1300} y={330} r={210} scale={p}><Roll x={-50} y={0} /><Roll x={60} y={20} /><X k={xk} x={0} y={10} r={110} /></Thought>}</Svg></Fx>; };
// 17 only shoes
const S17: React.FC<P> = ({d}) => <Fx d={d} at={[1300, 827]} base={1.15} push={0.05} flash><Svg><BakerHead />
  <Thought x={1300} y={330} r={210} scale={1}><Shoe x={-60} y={30} s={0.6} kind="spike" /><Shoe x={70} y={-30} s={0.5} kind="work" /></Thought></Svg></Fx>;
// 18 then the war
const S18: React.FC<P> = ({d}) => <Fx d={d} at={[960, 540]} push={0.1} flash shake={[[0, 0.6, 20]]}><Svg><Trench /><rect width={1920} height={1080} fill="#000" opacity={0.35} /><Pop text="KRIEG" x={960} y={560} at={0.05} size={220} color="#e9e3c8" rot={0} /></Svg></Fx>;
// 19 1918, you are seventeen
const S19: React.FC<P> = ({d}) => <Fx d={d} at={[760, 450]} base={1.0} push={0.06} whip={1}><Svg><Trench />
  <Rim c="#ffcf8a"><g transform="translate(760 1700) scale(2.6)"><Adult who="adi" outfit="soldier" face={{mouth: 'flat', brow: 'sad', look: 4}} /></g></Rim>
  <Pop text="17" x={1420} y={560} at={0.9} size={300} /><Corner text="1918" /></Svg></Fx>;
// 20 to the front (silhouettes)
const S20: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 600]} push={0.08}><Svg><SilDefs />
  <defs><linearGradient id="war" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#2a1a2a" /><stop offset={0.7} stopColor="#b0503a" /><stop offset={1} stopColor="#e08a4a" /></linearGradient></defs>
  <rect width={1920} height={1080} fill="url(#war)" />
  {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={300 + i * 450} cy={720} rx={200} ry={90} fill="#ffcf8a" opacity={0.25 * Math.max(0, Math.sin(t * 3 + i * 2))} />)}
  <path d="M0 860 Q480 820 960 850 Q1440 880 1920 840 L1920 1080 L0 1080Z" fill="#14101a" />
  {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${150 + i * 360 + t * 110} 880)`}><Figure ph={t * 6 + i * 0.7} gait="walk" helmet s={0.75} color="#14101a" /></g>)}</Svg></Fx>; };
// 21 many never come back
const S21: React.FC<P> = ({d}) => <Fx d={d} at={[960, 700]} push={0.1}><Svg>
  <defs><linearGradient id="dusk2" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#3a3050" /><stop offset={1} stopColor="#c08a6a" /></linearGradient></defs>
  <rect width={1920} height={1080} fill="url(#dusk2)" /><path d="M0 760 Q960 700 1920 760 L1920 1080 L0 1080Z" fill="#3a3a2a" />
  {Array.from({length: 24}, (_, i) => { const x = 120 + (i % 8) * 230 + (Math.floor(i / 8) % 2) * 110, y = 820 + Math.floor(i / 8) * 85; return <g key={i} transform={`translate(${x} ${y}) scale(${0.6 + Math.floor(i / 8) * 0.25})`} fill="#e9e3d2" stroke={INK} strokeWidth={4}><rect x={-8} y={-90} width={16} height={100} /><rect x={-36} y={-70} width={72} height={16} /></g>; })}</Svg></Fx>;
// 22 you do
const S22: React.FC<P> = ({d}) => { return <Fx d={d} at={[960, 640]} base={1.2} push={0.06} flash><Svg><Town />
  <g transform="translate(760 1040)"><Adult who="adi" outfit="soldier" face={{mouth: 'smile', look: 6}} /></g>
  <Pop text="DU SCHON." x={1300} y={300} at={0.15} size={100} /></Svg></Fx>; };
// 23 Germany is broke, hardly any work
const S23: React.FC<P> = ({d}) => <Fx d={d} at={[960, 580]} push={0.1} whip={-1}><Svg><ClosedGate /><Corner text="DEUTSCHLAND · 1919" /></Svg></Fx>;
// 24 so you do something crazy
const S24: React.FC<P> = ({d}) => { const b = usePop(0.4); return <Fx d={d} at={[760, 470]} push={0.06} whip={1}><Svg><Washroom k={0} />
  <g transform="translate(760 1700) scale(2.5)"><Adult who="adi" outfit="shirt" face={{mouth: 'grin', brow: 'up', look: 6}} /></g>{b > 0.01 && <Bulb x={1300} y={330} scale={b * 1.1} />}</Svg></Fx>; };
// 25 you clear out your mother's laundry room
const S25: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 620]} push={0.08} whip={-1}><Svg><Washroom k={0} t={t} />
  <g transform="translate(1300 1040)"><Adult who="adi" outfit="shirt" face={{mouth: 'grin', look: -6}} /></g>
  <Label text="MAMAS WASCHKÜCHE" x={1250} y={170} tx={700} ty={300} at={0.3} /></Svg></Fx>; };
// 26 the laundry flies out, your workbench comes in
export const S26: React.FC<P> = ({d}) => { const t = useT(); const out = useIn(0.1, 1.2, Easing.in(Easing.quad)), k = useIn(1.3, 2.2);
  const items = [['#f4f0e6', 0], ['#b8c8d8', 1], ['#e0b0a0', 2], ['#f4f0e6', 3], ['#c8b8a0', 4]] as const;
  return <Fx d={d} at={[960, 620]} push={0.06}><Svg><Washroom k={k} />
    {k < 0.99 && items.map(([c, i]) => <g key={i} transform={`translate(${300 + i * 260 - out * (1400 + i * 200)} ${300 + i * 40 - out * 300 * Math.sin(i + 1)}) rotate(${out * 400 * (i % 2 ? 1 : -1)})`} opacity={1 - k}><path d="M-60 -50 l120 0 l-10 110 l-100 0Z" fill={c} stroke={INK} strokeWidth={4} /></g>)}
    <g transform={`translate(${2400 - k * 1440} 0)`}><Bench x={0} y={780} w={600} /><Hammer x={120} y={740} t={t} /></g>
    <Label text="WERKBANK" x={1500} y={300} tx={1060} ty={760} at={2.1} /></Svg></Fx>; };
// 27 hardly any power: a generator by muscle power
const S27: React.FC<P> = ({d}) => { const t = useT(); const sp = useIn(0, d) * 14; const glow = 0.4 + 0.6 * Math.abs(Math.sin(t * 7));
  return <Fx d={d} at={[960, 600]} push={0.08} whip={1}><Svg><Washroom k={1} night /><rect width={1920} height={1080} fill="#0a0f24" opacity={0.4} />
    <g transform="translate(760 720)" stroke={INK} strokeWidth={6}><circle r={170} fill="#5a5a60" /><g transform={`rotate(${t * sp * 60})`}>{[0, 60, 120].map((a) => <line key={a} x1={0} y1={0} x2={Math.cos(a * Math.PI / 180) * 160} y2={Math.sin(a * Math.PI / 180) * 160} strokeWidth={10} />)}<rect x={140} y={-20} width={90} height={40} rx={10} fill="#a5764a" /></g><circle r={26} fill="#3a3a40" /></g>
    <path d="M930 720 Q1100 640 1230 420" fill="none" stroke="#2a2a30" strokeWidth={8} />
    <g transform="translate(1230 380)"><circle r={160 * glow} fill="#ffe27a" opacity={0.35} /><Bulb x={0} y={30} scale={0.7} /></g>
    <g transform="translate(1000 1060)"><g transform="scale(-1 1)"><Adult who="adi" outfit="apron" face={{mouth: 'frown', brow: 'angry', look: 8}} /></g></g>
    {(() => { const ang = t * sp * 60 * Math.PI / 180, hx = 760 + Math.cos(ang) * 185, hy = 720 + Math.sin(ang) * 185; return <g strokeLinecap="round">
      <path d={`M935 705 Q${(935 + hx) / 2} ${Math.max(705, hy) + 40} ${hx} ${hy}`} fill="none" stroke={INK} strokeWidth={44} />
      <path d={`M935 705 Q${(935 + hx) / 2} ${Math.max(705, hy) + 40} ${hx} ${hy}`} fill="none" stroke="#7d8fa3" strokeWidth={32} />
      <circle cx={hx} cy={hy} r={22} fill="#e9b991" stroke={INK} strokeWidth={5} /></g>; })()}
    <Label text="MUSKELKRAFT" x={420} y={240} tx={640} ty={600} at={1.6} /></Svg></Fx>; };
// 28 by day you mend the neighbours' shoes
export const S28: React.FC<P & {plain?: boolean}> = ({d, plain}) => { const t = useT(); const n = Math.min(6, Math.floor(t * 4));
  return <Fx d={d} at={[900, 700]} base={plain ? 1.35 : 1} push={0.08} whip={-1}><Svg><Washroom k={1} />
    <Bench x={860} y={760} w={760} />{Array.from({length: n}, (_, i) => <Shoe key={i} x={560 + i * 110} y={755} s={0.42} kind="work" color={['#6b4128', '#3a2a22', '#8a5a3a'][i % 3]} />)}<Hammer x={1180} y={720} t={t} />
    <g transform="translate(1400 1060)"><g transform="scale(-1 1)"><Adult who="adi" outfit="apron" face={{mouth: 'flat', look: 8}} /></g></g>
    {!plain && <><Label text="NACHBARN" x={500} y={300} tx={640} ty={700} at={0.6} /><Corner text="TAGSÜBER" /></>}</Svg></Fx>; };
// 29 by night you sew your own idea (POV, candle)
const S29: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 540]} push={0.08} whip={1}><PovSew t={t} /><Svg><rect width={1920} height={1080} fill="#0a0f24" opacity={0.45} />
  <defs><radialGradient id="cand"><stop offset={0} stopColor="#ffcf7a" stopOpacity={0.5} /><stop offset={1} stopColor="#ffcf7a" stopOpacity={0} /></radialGradient></defs>
  <circle cx={330} cy={300} r={520} fill="url(#cand)" /><Candle x={330} y={300} r={200} /><Corner text="NACHTS" /></Svg></Fx>; };
// 30 shoes for one single thing
const S30: React.FC<P> = ({d}) => { const g = useIn(0.1, 1.0); return <Fx d={d} at={[960, 640]} base={1.4} push={0.1}><Svg><Washroom k={1} night /><rect width={1920} height={1080} fill="#000" opacity={0.55} />
  <Bench x={960} y={740} /><circle cx={960} cy={690} r={300} fill="#ffe7a8" opacity={0.3 * g} /><Shoe x={960} y={735} s={0.9} kind="spike" /></Svg></Fx>; };
// 31 Sport.
const S31: React.FC<P> = ({d}) => { const t = useT(); const o = useIn(d - 0.8, d);
  return <Fx d={d} at={[960, 600]} push={0.1} flash shake={[[0, 0.4, 14]]}><Svg><SilDefs />
    <defs><linearGradient id="spo" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#2a2a5a" /><stop offset={1} stopColor="#ff9a4a" /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#spo)" /><rect y={860} width={1920} height={220} fill="#14101a" />
    <g transform={`translate(${100 + t * 700} 870)`}><Figure ph={t * 11} gait="run" s={0.68} color="#14101a" /></g>
    <Pop text="SPORT." x={960} y={330} at={0.05} size={220} />
    <rect width={1920} height={1080} fill="#000" opacity={o} /></Svg></Fx>; };

export const KAP: [string, number, React.FC<P>][] = [
  ['Kapitel I', 0, () => <Card />],
  ['Geburt', 4.08, S1], ['Stadt', 7.13, S2], ['Aurach', 10.12, S3], ['Merk dir', 13.65, S4], ['Familie', 15.07, S5], ['Vater', 18.39, S6], ['Leder', 20.72, S7], ['Adi', 22.53, S8],
  ['Gegenteil', 24.0, S9], ['Redet', 26.12, S10], ['Lacht', 27.88, S11], ['Zusammen', 30.22, S12], ['Eltern', 31.56, S13], ['Bäcker', 33.91, S14], ['Teig', 35.16, S15], ['Kopf', 38.32, S16],
  ['Schuhe', 40.75, S17], ['Krieg', 42.24, S18], ['Siebzehn', 43.27, S19], ['Front', 45.97, S20], ['Nie zurück', 47.52, S21], ['Du schon', 49.0, S22], ['Pleite', 50.36, S23], ['Verrückt', 53.59, S24],
  ['Waschküche', 55.42, S25], ['Werkbank', 57.69, S26], ['Generator', 60.9, S27], ['Nachbarn', 65.14, S28], ['Nachts', 67.52, S29], ['Idee', 69.92, S30], ['Sport', 72.27, S31],
];
export const GANCHO_LEN = 28.0, KAP1_LEN = 75.2;
export const TOTAL1V2 = GANCHO_LEN + KAP1_LEN;
const Layers: React.FC<{name: string}> = ({name}) => name === 'Titel' || name === 'Kapitel I' ? null : <><TopDark /><Dust n={18} /><Vignette /><Watermark /></>;
const Track: React.FC<{shots: [string, number, React.FC<P>][]; len: number}> = ({shots, len}) => <>{shots.map(([name, from, C], i) => {
  const to = i + 1 < shots.length ? shots[i + 1][1] : len;
  return <Sequence key={name} name={name} from={Math.round(from * FPS)} durationInFrames={Math.round(to * FPS) - Math.round(from * FPS)}><C d={to - from} /><Layers name={name} /></Sequence>;
})}</>;
export const Teil1v2: React.FC = () => {
  void random; void useCurrentFrame;
  return <AbsoluteFill style={{background: '#000'}}>
    <Sequence name="Gancho" durationInFrames={Math.round(GANCHO_LEN * FPS)}><Track shots={SHOTS_G3} len={GANCHO_LEN} /></Sequence>
    <Sequence name="Kapitel I" from={Math.round(GANCHO_LEN * FPS)}><Track shots={KAP} len={KAP1_LEN} /></Sequence>
  </AbsoluteFill>;
};
