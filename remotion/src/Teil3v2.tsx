// Part 3, new style: Kapitel III "Der Riss" + mid-video pause
import React from 'react';
import {AbsoluteFill, Easing, Sequence, useCurrentFrame} from 'remotion';
import './fonts';
import {Adult, Bubble, INK, Stamp} from './art';
import {Dust, Vignette} from './sets';
import {Bench, Desk, Factory, Hammer, Headline, Shoe, Thought, Town, Trench, Washroom} from './sets2';
import {FactoryFront} from './sets3';
import {Bars, Bunker, Canvas, Crate, DiningRoom, DinnerTable, Door, Helmet, Jeep, NightSky, NightTown, Plane, ShelterBench, Villa} from './sets4';
import {Fx} from './Gancho2';
import {City, Corner, Dashed, Label, Rim, ShoeOutline} from './Gancho3';
import {Figure} from './fx2';
import {FPS, MarkerCircle, Polaroid, Svg, TopDark, useIn, usePop, useT, Watermark} from './Video';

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
    <div style={{opacity: a, fontFamily: 'Oswald', fontWeight: 500, letterSpacing: 10, fontSize: 30, color: '#b8ab8e'}}>KAPITEL III</div>
    <div style={{opacity: b, translate: `0px ${(1 - b) * 14}px`, fontFamily: 'Pirata One', fontSize: 110, color: '#f1e8d4', marginTop: 6}}>Der Riss</div>
  </AbsoluteFill>;
};
// close-up band on Rudolf's eyes in the dark
const RudiEyes: React.FC<{outfit?: 'suit' | 'soldier'}> = ({outfit = 'suit'}) => <Svg><rect width={1920} height={1080} fill="#0d0b10" />
  <g transform="translate(960 2030) scale(3.2)"><Adult who="rudolf" outfit={outfit} face={{mouth: 'frown', brow: 'angry', look: 0}} /></g>
  <defs><linearGradient id="rT" x1={0} y1={0} x2={0} y2={1}><stop offset={0.75} stopColor="#0d0b10" /><stop offset={1} stopColor="#0d0b10" stopOpacity={0} /></linearGradient>
    <linearGradient id="rB" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#0d0b10" stopOpacity={0} /><stop offset={0.25} stopColor="#0d0b10" /></linearGradient></defs>
  <rect width={1920} height={470} fill="url(#rT)" /><rect y={600} width={1920} height={480} fill="url(#rB)" /></Svg>;
const Blasts: React.FC<{t: number}> = ({t}) => <g>{[[300, 0.2], [1500, 0.9], [900, 1.5], [1200, 0.5]].map(([x, a], i) => { const k = ((t - a) % 1.8 + 1.8) % 1.8 / 1.8;
  return <g key={i} opacity={(1 - k) * 0.9}><circle cx={x} cy={470} r={50 + k * 200} fill="#ffb04a" /><circle cx={x} cy={470} r={24 + k * 110} fill="#fff0b0" /></g>; })}</g>;

// 1 at home it gets tight
const S1: React.FC<P> = ({d}) => <Fx d={d} at={[960, 520]} push={0.12}><Svg><Villa lit={1} /><Corner text="HERZOGENAURACH · 1930ER" /></Svg></Fx>;
// 2 two families, one villa
const S2: React.FC<P> = ({d}) => <Fx d={d} at={[960, 560]} push={0.08} whip={1}><Svg>
  <Villa lit={1} clipKids={(side) => side === 0
    ? <><g transform="translate(540 700) scale(0.4)"><Adult who="adi" face={{mouth: 'smile', look: 6}} /></g><g transform="translate(700 700) scale(0.4)"><Adult who="kaethe" face={{mouth: 'smile', look: -6}} /></g></>
    : <><g transform="translate(1220 700) scale(0.4)"><Adult who="rudolf" face={{mouth: 'flat', look: 6}} /></g><g transform="translate(1380 700) scale(0.4)"><Adult who="friedl" face={{mouth: 'flat', look: -6}} /></g></>} />
  <Label text="DU & KÄTHE" x={420} y={250} tx={600} ty={430} at={0.3} /><Label text="RUDOLF & FRAU" x={1520} y={250} tx={1300} ty={430} at={0.9} /></Svg></Fx>;
// 3 the two women can't stand each other (face to face close-up)
const S3: React.FC<P> = ({d}) => { const f = useCurrentFrame(); const z = usePop(0.3);
  return <Fx d={d} at={[960, 500]} push={0.06} shake={[[0.3, 0.8, 8]]}><Svg><rect width={1920} height={1080} fill="#3a2430" />
    <g transform="translate(560 1700) scale(2.4)"><Adult who="kaethe" face={{mouth: 'frown', brow: 'angry', look: 9}} /></g>
    <g transform="translate(1360 1700) scale(2.4)"><g transform="scale(-1 1)"><Adult who="friedl" face={{mouth: 'frown', brow: 'angry', look: 9}} /></g></g>
    {z > 0.01 && <g transform={`translate(960 420) scale(${z * 1.6})`}><path d="M-30 -120 l60 110 l-40 12 l70 130 l-30 -110 l40 -12 l-60 -110Z" fill="#ffd84a" stroke={INK} strokeWidth={5} opacity={f % 8 < 5 ? 1 : 0.4} /></g>}</Svg></Fx>; };
// 4 every argument at dinner a bit louder
const S4: React.FC<P> = ({d}) => { const sh = useIn(0.2, d); const bub = [usePop(0.2), usePop(0.7), usePop(1.2), usePop(1.7)];
  const who = ['adi', 'kaethe', 'friedl', 'rudolf'] as const; const xs = [420, 760, 1160, 1500];
  return <Fx d={d} at={[960, 600]} push={0.1} shake={[[1.6, d, 6]]}><Svg><DiningRoom shake={sh} />
    {who.map((w, i) => <g key={w} transform={`translate(${xs[i]} 1040)`}>{i < 2 ? <Adult who={w} face={{mouth: i === 1 ? 'open' : 'frown', brow: 'angry', look: 6}} /> : <g transform="scale(-1 1)"><Adult who={w} face={{mouth: i === 2 ? 'open' : 'frown', brow: 'angry', look: 6}} /></g>}</g>)}
    <DinnerTable shake={sh} />
    {[[760, 260, '!'], [1160, 230, '!!'], [1500, 260, '!!!'], [420, 220, '!!!!']].map(([x, y, tx], i) => bub[i] > 0.01 ? <Bubble key={i} text={tx as string} x={x as number} y={y as number} w={120 + i * 50} tail={[0, 90]} scale={bub[i] * (0.7 + i * 0.15)} /> : null)}</Svg></Fx>; };
// 5 every door slammed harder
const S5: React.FC<P> = ({d}) => { const c = useIn(0.3, 0.55), hit = useIn(0.55, 0.57) * (1 - useIn(0.57, 1.5));
  return <Fx d={d} at={[960, 480]} push={0.05}><Svg><Door close={c} hit={hit} /><Pop text="RUMMS!" x={960} y={560} at={0.55} size={180} color="#ffd84a" rot={-6} /></Svg></Fx>; };
// 6 1939, war
const S6: React.FC<P> = ({d}) => <Fx d={d} at={[960, 420]} push={0.08} flash shake={[[0, 0.5, 16]]}><Svg><Headline title="KRIEG" sub="Der Zweite Weltkrieg beginnt" date="1. September 1939" /></Svg></Fx>;
// 7 Rudolf has to join the army
const S7: React.FC<P> = ({d}) => <Fx d={d} at={[760, 450]} push={0.06} whip={1}><Svg><Trench />
  <Rim c="#ffcf8a"><g transform="translate(760 1700) scale(2.6)"><Adult who="rudolf" outfit="soldier" face={{mouth: 'frown', brow: 'sad', look: 4}} /></g></Rim>
  <Label text="RUDOLF" x={1400} y={300} tx={1000} ty={430} at={0.2} /><Corner text="1939" /></Svg></Fx>;
// 8 you stay in the factory
const S8: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 640]} push={0.08} whip={-1}><Svg><Factory /><Bench x={960} y={780} w={700} /><Shoe x={900} y={775} s={0.6} kind="spike" /><Hammer x={1020} y={740} t={t} />
  <g transform="translate(1250 1060)"><Adult who="adi" outfit="apron" face={{mouth: 'flat', look: -6}} /></g><Label text="DU" x={1560} y={300} tx={1290} ty={560} at={0.2} /></Svg></Fx>; };
// 9 why me and not him?
const S9: React.FC<P> = ({d}) => { const p = usePop(0.3); return <Fx d={d} at={[760, 560]} base={1.3} push={0.08}><Svg><Trench />
  <g transform="translate(700 1100)"><Adult who="rudolf" outfit="soldier" face={{mouth: 'frown', brow: 'sad', look: 8}} /></g>
  {p > 0.01 && <Thought x={1200} y={360} r={200} scale={p * 0.85}><text y={-10} textAnchor="middle" fontFamily="Permanent Marker" fontSize={64} fill="#2a2420">Warum ich?</text>
    <text y={60} textAnchor="middle" fontFamily="Permanent Marker" fontSize={44} fill="#8c826d">…und nicht er?</text></Thought>}</Svg></Fx>; };
// 10 1943, night, air-raid alarm
const S10: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 400]} push={0.08} flash><Svg><NightSky t={t + 1} /><Pop text="FLIEGERALARM" x={960} y={560} at={0.6} size={120} color="#ffd84a" rot={0} /><Corner text="FRANKEN · 1943" /></Svg></Fx>; };
// 11 bombs over Franconia
export const S11: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 640]} push={0.1} shake={[[0, d, 10]]}><Svg><NightTown /><Blasts t={t} /></Svg></Fx>; };
// 12 you and Käthe run into the shelter (silhouettes running to the entrance)
const S12: React.FC<P> = ({d}) => { const t = useT();
  return <Fx d={d} at={[960, 620]} push={0.06} whip={1}><Svg><NightSky t={t + 3} planes={2} />
    <g stroke={INK} strokeWidth={6}><path d="M1100 860 Q1400 560 1800 600 L1920 860Z" fill="#3a3a44" /><rect x={1380} y={680} width={200} height={180} fill="#14121c" /><rect x={1380} y={680} width={200} height={30} fill="#5a5a60" /></g>
    {[0, 1].map((i) => <g key={i} transform={`translate(${200 + t * 520 - i * 170} 880)`}><Figure ph={t * 11 + i} s={0.55} color="#0c0a12" /></g>)}
    <Label text="LUFTSCHUTZBUNKER" x={1480} y={400} tx={1480} ty={660} at={0.3} /></Svg></Fx>; };
// 13 Rudolf and his family are already inside
const S13: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[700, 640]} base={1.15} push={0.08}><Svg><Bunker t={t} vent={false} door={1} />
  <g transform="translate(320 1040)"><Adult who="friedl" face={{mouth: 'frown', look: 8}} /></g><g transform="translate(560 1040)"><Adult who="rudolf" face={{mouth: 'frown', brow: 'angry', look: 8}} /></g>
  <ShelterBench x={160} w={560} /><Label text="SCHON DRIN" x={1000} y={260} tx={600} ty={500} at={0.3} /></Svg></Fx>; };
// 14 you look up and mutter
const S14: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[900, 420]} push={0.06} whip={-1}><Svg><Bunker t={t + 2} />
  <Rim c="#ffe7a0"><g transform="translate(760 1750) scale(2.4)"><Adult who="adi" face={{mouth: 'flat', brow: 'angry', look: 10}} /></g></Rim>
  <path d="M1000 330 Q1000 260 960 210" fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="14 10" /></Svg></Fx>; };
// 15 the sentence
export const S15: React.FC<P> = ({d}) => { const t = useT(); const p = usePop(0.1), p2 = usePop(1.0);
  return <Fx d={d} at={[900, 420]} base={1.05} push={0.06}><Svg><Bunker t={t + 4} />
    <g transform="translate(700 1080)"><Adult who="adi" face={{mouth: 'frown', brow: 'angry', look: 10}} /></g>
    {p > 0.01 && <Bubble text="Die verdammten Schweine …" x={1240} y={420} w={560} tail={[-260, 60]} scale={p * 0.9} />}
    {p2 > 0.01 && <Bubble text="… sind schon wieder da!" x={1300} y={580} w={520} tail={[-300, 40]} scale={p2 * 0.9} />}<Corner text="MAN ERZÄHLT SICH …" /></Svg></Fx>; };
// 16 you mean the planes
const S16: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 360]} base={1.2} push={0.05} whip={1}><Svg><NightSky t={t + 6} flash={false} planes={0} />
  <Plane x={700 + t * 200} y={330} s={0.9} /><Label text="DIE FLUGZEUGE" x={1300} y={640} tx={760 + t * 200} ty={420} at={0.15} /></Svg></Fx>; };
// 17 Rudolf is sure: you mean him
const S17: React.FC<P> = ({d}) => <Fx d={d} at={[960, 540]} push={0.08} flash shake={[[0, 0.4, 14]]}><RudiEyes /><Svg><Pop text="ER MEINT MICH!" x={960} y={820} at={0.2} size={110} color="#ff5a4a" rot={0} /></Svg></Fx>;
// 18 remember this sentence
const S18: React.FC<P> = ({d}) => <Fx d={d} at={[960, 540]} push={0.08} flash><Svg><rect width={1920} height={1080} fill="#0c0b0e" />
  <text x={960} y={560} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={64} fill="#f1e8d4">„Die verdammten Schweine sind schon wieder da."</text>
  <MarkerCircle cx={960} cy={540} rx={820} ry={110} k={useIn(0.1, 0.8)} /><Pop text="MERK DIR DIESEN SATZ" x={960} y={300} at={0.2} size={70} rot={0} /></Svg></Fx>;
// 19 did it really happen? a legend
const BunkerPic: React.FC = () => { const t = useT(); return <><Bunker t={t} /><g transform="translate(700 1080)"><Adult who="adi" face={{mouth: 'open', look: 10}} /></g><g transform="translate(1250 1080)"><g transform="scale(-1 1)"><Adult who="rudolf" face={{mouth: 'frown', brow: 'angry', look: 10}} /></g></g></>; };
const S19: React.FC<P> = ({d}) => { const s = usePop(1.4, 13), q = usePop(2.6);
  return <Fx d={d} at={[960, 520]} push={0.06}><Svg><Desk><Polaroid x={-120} y={-40} rot={-4} caption="Bunker · 1943"><BunkerPic /></Polaroid>
    {q > 0.01 && <text x={430} y={60} textAnchor="middle" fontFamily="Permanent Marker" fontSize={320 * q} fill="#c8262c">?</text>}</Desk>
    <Stamp text="LEGENDE" x={1320} y={820} scale={s > 0.01 ? (2 - s) * 0.8 : 0} rot={-10} size={70} /></Svg></Fx>; };
// 20 the factory must work for the war
const S20: React.FC<P> = ({d}) => { const b = useIn(0.4, 1.0, Easing.in(Easing.quad)), dark = useIn(0, 1.2);
  return <Fx d={d} at={[960, 480]} push={0.08} whip={1} shake={[[1.0, 1.4, 12]]}><Svg><FactoryFront k={1} /><rect width={1920} height={1080} fill="#2a2a34" opacity={dark * 0.45} />
    <g transform={`translate(960 ${-300 + 780 * b})`} stroke={INK} strokeWidth={6}><rect x={-490} y={-60} width={980} height={150} fill="#6b6c44" />
      <text y={45} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={92} letterSpacing={10} fill="#e9e3c8" stroke="none">RÜSTUNGSBETRIEB</text></g><Corner text="1943" /></Svg></Fx>; };
// 21 instead of shoes: anti-tank weapons (shoe outline fades, crates fall)
const S21: React.FC<P> = ({d}) => { const g = useIn(0.1, 0.8), k = useIn(0.6, 1.8);
  return <Fx d={d} at={[960, 700]} push={0.06}><Svg><Factory /><rect width={1920} height={1080} fill="#2a2a34" opacity={0.35} />
    <g transform="translate(960 560)"><Dashed k={1 - g}><ShoeOutline /></Dashed></g>
    {[[520, 1010], [960, 1030], [1400, 1010], [740, 900], [1180, 900], [960, 790]].map(([x, y], i) => <g key={i} transform={`translate(0 ${(1 - Math.max(0, Math.min(1, k * 1.6 - i * 0.12))) * -1400})`}><Crate x={x} y={y} s={1.1} word="WAFFEN" /></g>)}
    <Pop text="STATT SCHUHEN" x={960} y={260} at={0.1} size={90} rot={0} /></Svg></Fx>; };
// 22 1945, the war is over
const S22: React.FC<P> = ({d}) => <Fx d={d} at={[960, 420]} push={0.08} flash whip={-1}><Svg><Headline title="FRIEDEN" sub="Der Krieg in Europa ist vorbei" date="8. Mai 1945" /></Svg></Fx>;
// 23 American soldiers come to Herzogenaurach
const S23: React.FC<P> = ({d}) => { const t = useT(); const j = useIn(0.1, 2.4, Easing.out(Easing.cubic));
  return <Fx d={d} at={[960, 640]} push={0.08} whip={1}><Svg><Town river={false} />
    <Jeep x={-400 + j * 1250} y={1010} s={0.9} t={j < 1 ? t : 0} /><City name="HERZOGENAURACH" sub="1945" x={960} y={180} at={0.2} />
    <Label text="AMERIKANER" x={1500} y={420} tx={-400 + j * 1250 + 100} ty={800} at={1.4} /></Svg></Fx>; };
// 24 Rudolf is arrested
const S24: React.FC<P> = ({d}) => { const s = usePop(0.4, 13);
  return <Fx d={d} at={[960, 600]} base={1.15} push={0.08} whip={-1}><Svg><Town river={false} /><rect width={1920} height={1080} fill="#4a4a60" opacity={0.3} />
    <g transform="translate(620 1040)"><Adult who="gi" face={{mouth: 'flat', look: 6}} /></g><g transform="translate(960 1040)"><Adult who="rudolf" face={{mouth: 'frown', brow: 'sad', look: -6}} /></g><g transform="translate(1300 1040)"><g transform="scale(-1 1)"><Adult who="gi" face={{mouth: 'flat', look: 6}} /></g></g>
    <Stamp text="FESTGENOMMEN" x={1360} y={230} scale={s > 0.01 ? (2 - s) * 0.75 : 0} rot={-6} size={72} /></Svg></Fx>; };
// 25 he's convinced you betrayed him
const S25: React.FC<P> = ({d}) => { const p = usePop(0.3); return <Fx d={d} at={[760, 520]} base={1.2} push={0.08}><Svg><rect width={1920} height={1080} fill="#8a8a90" />
  <g transform="translate(682 1100)"><Adult who="rudolf" face={{mouth: 'frown', brow: 'angry', look: 10}} /></g><Bars />
  {p > 0.01 && <Thought x={1260} y={380} r={200} scale={p * 0.85}><text y={-14} textAnchor="middle" fontFamily="Permanent Marker" fontSize={56} fill="#2a2420">Adi hat mich</text>
    <text y={60} textAnchor="middle" fontFamily="Permanent Marker" fontSize={66} fill="#c8262c">verraten!</text></Thought>}</Svg></Fx>; };
// 26 never proven
const S26: React.FC<P> = ({d}) => { const s = usePop(0.4, 13); return <Fx d={d} at={[960, 540]} push={0.06} whip={1}><Svg><Desk>
  <text x={0} y={-160} textAnchor="middle" fontFamily="Permanent Marker" fontSize={150} fill="#2a2420">Verrat?</text>
  {Array.from({length: 5}, (_, i) => <line key={i} x1={-460} x2={460} y1={-40 + i * 50} y2={-40 + i * 50} stroke="#8c826d" strokeWidth={9} />)}</Desk>
  <Stamp text="NIE BEWIESEN" x={1150} y={850} scale={s > 0.01 ? (2 - s) * 0.85 : 0} rot={-8} size={80} /></Svg></Fx>; };
// 27 for Rudolf it's the truth
const S27: React.FC<P> = ({d}) => <Fx d={d} at={[960, 540]} push={0.08}><RudiEyes /><Svg><Pop text="FÜR RUDOLF: DIE WAHRHEIT" x={960} y={830} at={0.15} size={90} rot={0} /></Svg></Fx>;
// 28 you carry on
const S28: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[800, 700]} base={1.5} push={0.06} flash whip={-1}><Svg><Washroom k={1} />
  <Bench x={760} y={740} /><Shoe x={700} y={735} s={0.55} kind="work" /><Hammer x={860} y={700} t={t * 1.4} />
  <g transform="translate(1120 1040)"><g transform="scale(-1 1)"><Adult who="adi" outfit="apron" face={{mouth: 'flat', look: 6}} /></g></g></Svg></Fx>; };
// 29 from December you make shoes for the Americans
const S29: React.FC<P> = ({d}) => <Fx d={d} at={[960, 640]} push={0.08} whip={1}><Svg><Washroom k={1} /><Bench x={860} y={740} w={760} /><Shoe x={860} y={735} s={0.6} kind="boot" color="#6b6c44" />
  <g transform="translate(1400 1040)"><g transform="scale(-1 1)"><Adult who="adi" outfit="apron" face={{mouth: 'smile', look: 6}} /></g></g>
  <g transform="translate(380 1040)"><Adult who="gi" face={{mouth: 'smile', look: 6}} /></g>
  <Label text="AMERIKANER" x={380} y={220} tx={380} ty={450} at={0.3} /><Corner text="DEZEMBER 1945" /></Svg></Fx>;
// 30 from what the war left behind (helmet + tent canvas -> shoe)
const S30: React.FC<P> = ({d}) => { const m = useIn(0.6, 1.6); return <Fx d={d} at={[960, 640]} base={1.4} push={0.08}><Svg><Washroom k={1} /><Bench x={960} y={740} w={760} />
  <g opacity={1 - m}><Helmet x={800} y={738} s={0.8} /><Canvas x={1100} y={700} s={0.7} /></g>
  <g transform="translate(960 620)"><Dashed k={Math.sin(m * Math.PI)}><ShoeOutline /></Dashed></g>
  <g opacity={m}><Shoe x={860} y={735} s={0.6} kind="boot" color="#6b6c44" /><Shoe x={1080} y={735} s={0.6} kind="spike" color="#8a8458" /></g>
  <Label text="HELME & ZELTE" x={500} y={300} tx={780} ty={660} at={0.1} /></Svg></Fx>; };
// 31 short pause (VHS pause)
const S31: React.FC<P> = ({d}) => { const f = useCurrentFrame(); return <AbsoluteFill><Fx d={d} at={[960, 640]} base={1.4} push={0} gray><Svg><Washroom k={1} /><Bench x={960} y={740} w={760} /><Shoe x={860} y={735} s={0.6} kind="boot" color="#6b6c44" /></Svg></Fx>
  <Svg>{Array.from({length: 4}, (_, i) => <rect key={i} y={(i * 290 + f * 9) % 1080} width={1920} height={8} fill="#fff" opacity={0.15} />)}
    <g opacity={f % 30 < 20 ? 1 : 0.4}><rect x={760} y={420} width={70} height={240} fill="#fff" /><rect x={880} y={420} width={70} height={240} fill="#fff" /></g>
    <text x={1010} y={590} fontFamily="Oswald" fontWeight={700} fontSize={110} fill="#fff">PAUSE</text></Svg></AbsoluteFill>; };
// 32 who's next? write a name in the comments (generic comment box)
const NAMES = ['Beethoven?', 'Einstein?', 'Mozart?', 'Sisi?'];
const S32: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 540]} push={0.05}><Svg><rect width={1920} height={1080} fill="#16141c" />
  <text x={960} y={190} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={80} fill="#fff">WER IST ALS NÄCHSTES DRAN?</text>
  {NAMES.map((n, i) => { const k = Math.max(0, Math.min(1, (t - 0.4 - i * 0.7) / 0.6)); if (k <= 0) return null; const txt = n.slice(0, Math.ceil(n.length * k));
    return <g key={n} transform={`translate(560 ${320 + i * 170})`}><circle cx={0} cy={50} r={44} fill={['#d0262b', '#2f6bd0', '#c9a24a', '#5d7a3e'][i]} />
      <rect x={70} y={0} width={760} height={100} rx={16} fill="#2a2834" /><text x={100} y={66} fontFamily="Oswald" fontSize={52} fill="#fff">{txt}</text></g>; })}</Svg></Fx>; };
// 33 a subscription helps (generic button, clicked)
const S33: React.FC<P> = ({d}) => { const t = useT(); const c = useIn(1.2, 1.4), back = useIn(1.4, 1.6); const pressed = c > 0.5;
  const cx = 1500 - useIn(0.2, 1.2, Easing.inOut(Easing.cubic)) * 420, cy = 820 - useIn(0.2, 1.2, Easing.inOut(Easing.cubic)) * 260; const o = useIn(d - 0.6, d);
  return <Fx d={d} at={[960, 540]} push={0.05}><Svg><rect width={1920} height={1080} fill="#16141c" />
    <g transform={`translate(960 540) scale(${1 - 0.06 * c + 0.06 * back})`}><rect x={-330} y={-80} width={660} height={160} rx={80} fill={pressed ? '#3a3844' : '#d0262b'} />
      <text y={26} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={76} fill="#fff" letterSpacing={4}>{pressed ? 'ABONNIERT ✓' : 'ABONNIEREN'}</text></g>
    <path d={`M${cx} ${cy} l0 70 l18 -18 l14 30 l12 -6 l-14 -30 l26 0Z`} fill="#fff" stroke={INK} strokeWidth={4} />
    {pressed && <circle cx={cx} cy={cy} r={20 + (t - 1.2) * 120} fill="none" stroke="#fff" strokeWidth={4} opacity={Math.max(0, 1 - (t - 1.2) * 2)} />}
    <rect width={1920} height={1080} fill="#000" opacity={o} /></Svg></Fx>; };

export const KAP: [string, number, React.FC<P>][] = [
  ['Kapitel III', 0, () => <Card />],
  ['Villa', 4.08, S1], ['Zwei Familien', 6.08, S2], ['Die Frauen', 8.44, S3], ['Abendessen', 11.3, S4], ['Tür', 14.19, S5], ['Krieg', 17.26, S6], ['Armee', 19.79, S7], ['Fabrik', 21.61, S8],
  ['Warum ich', 23.41, S9], ['Fliegeralarm', 27.24, S10], ['Bomben', 30.69, S11], ['Rennen', 32.19, S12], ['Schon drin', 34.73, S13], ['Nach oben', 37.54, S14], ['Der Satz', 40.28, S15],
  ['Flugzeuge', 43.04, S16], ['Meint mich', 44.55, S17], ['Merk dir', 47.2, S18], ['Legende', 48.64, S19], ['Rüstung', 53.39, S20], ['Waffen', 56.49, S21], ['Frieden', 59.32, S22],
  ['Amerikaner', 62.95, S23], ['Festgenommen', 66.06, S24], ['Verrat', 67.66, S25], ['Nie bewiesen', 70.58, S26], ['Wahrheit', 72.23, S27], ['Weiter', 74.91, S28], ['Dezember', 76.56, S29],
  ['Helme', 79.37, S30], ['Pause', 82.86, S31], ['Kommentare', 84.04, S32], ['Abo', 87.89, S33],
];
export const TOTAL3V2 = 93.2;
const PAPER = new Set(['Krieg', 'Legende', 'Nie bewiesen', 'Frieden']);
export const Teil3v2: React.FC = () => <AbsoluteFill style={{background: '#000'}}>{KAP.map(([name, from, C], i) => {
  const to = i + 1 < KAP.length ? KAP[i + 1][1] : TOTAL3V2;
  return <Sequence key={name} name={name} from={Math.round(from * FPS)} durationInFrames={Math.round(to * FPS) - Math.round(from * FPS)}><C d={to - from} />
    {name !== 'Kapitel III' && <><TopDark /><Dust n={PAPER.has(name) ? 12 : 18} /><Vignette /><Watermark /></>}</Sequence>;
})}</AbsoluteFill>;
