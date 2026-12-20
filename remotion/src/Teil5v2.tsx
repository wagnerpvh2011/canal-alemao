// Part 5, new style: Kapitel V "Die Stadt der zwei Schuhe"
import React from 'react';
import {AbsoluteFill, Easing, Sequence} from 'remotion';
import './fonts';
import {Adult, Bubble, INK, Stamp} from './art';
import {Dust, Vignette} from './sets';
import {Bench, Desk, Headline, Pitch, Shoe, Town, Washroom} from './sets2';
import {Fx} from './Gancho2';
import {City, Corner, Label, PovSew, SilDefs} from './Gancho3';
import {Figure, OldTownMap} from './fx2';
import {WorldMap} from './maps';
import {FPS, Svg, TopDark, useIn, usePop, useT, Watermark} from './Video';

type P = {d: number};
const BLUE = '#2f6bd0', RED = '#d0262b';
const Pop: React.FC<{text: string; x: number; y: number; at?: number; size?: number; color?: string; rot?: number}> = ({text, x, y, at = 0, size = 140, color = '#fff', rot = -4}) => {
  const p = usePop(at, 9);
  return p > 0.01 ? <text x={x} y={y} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={size} fill={color} stroke={INK} strokeWidth={14} paintOrder="stroke" letterSpacing={3}
    transform={`translate(${x} ${y}) rotate(${rot}) scale(${p}) translate(${-x} ${-y})`}>{text}</text> : null;
};
const Card: React.FC = () => {
  const a = useIn(0.3, 1.2), b = useIn(0.9, 1.8), out = useIn(3.6, 4.05);
  return <AbsoluteFill style={{background: '#0c0b0e', alignItems: 'center', justifyContent: 'center', opacity: 1 - out}}>
    <div style={{opacity: a, fontSize: 60, color: '#c9a24a', marginBottom: 10}}>★</div>
    <div style={{opacity: a, fontFamily: 'Oswald', fontWeight: 500, letterSpacing: 10, fontSize: 30, color: '#b8ab8e'}}>KAPITEL V</div>
    <div style={{opacity: b, translate: `0px ${(1 - b) * 14}px`, fontFamily: 'Pirata One', fontSize: 110, color: '#f1e8d4', marginTop: 6}}>Die Stadt der zwei Schuhe</div>
  </AbsoluteFill>;
};
const Split: React.FC<{left: React.ReactNode; right: React.ReactNode}> = ({left, right}) => <>
  <svg x={0} y={0} width={960} height={1080} viewBox="480 0 960 1080">{left}</svg>
  <svg x={960} y={0} width={960} height={1080} viewBox="480 0 960 1080">{right}</svg>
  <line x1={960} y1={0} x2={960} y2={1080} stroke={INK} strokeWidth={12} /></>;
const ShopSign: React.FC<{x: number; y: number; text: string; c: string; at: number}> = ({x, y, text, c, at}) => { const p = usePop(at, 11);
  return p > 0.01 ? <g transform={`translate(${x} ${y}) scale(${p}) rotate(-3)`} stroke={INK} strokeWidth={5}><rect x={-170} y={-50} width={340} height={100} rx={10} fill={c} /><text y={22} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={56} fill="#fff" stroke="none" letterSpacing={3}>{text}</text></g> : null; };
// a football boot sole seen from below with screw-in studs
const Sole: React.FC<{t: number; out?: number}> = ({t, out = 0}) => <g>
  <path d="M-420 0 C-420 -150 -160 -190 120 -170 C330 -155 440 -80 440 0 C440 80 330 150 120 165 C-160 185 -420 150 -420 0Z" fill="#2a2426" stroke={INK} strokeWidth={8} />
  {[[-300, -70], [-300, 70], [-120, -90], [-120, 90], [80, -95], [80, 95], [270, -60], [270, 60], [360, 0]].map(([x, y], i) => {
    const lift = i === 4 ? out : 0; return <g key={i} transform={`translate(${x} ${y - lift * 60}) rotate(${t * 400 * (i === 4 ? 1 : 0)})`}>
      <circle r={38} fill="#c8c8d0" stroke={INK} strokeWidth={5} /><path d="M-20 0 L20 0 M0 -20 L0 20" stroke="#6a6a70" strokeWidth={6} /></g>; })}
</g>;
const Scoreboard: React.FC<{a: string; b: string; flash?: number}> = ({a, b, flash = 0}) => <g>
  <rect width={1920} height={1080} fill="#14161c" />
  <g transform="translate(960 520)" stroke={INK} strokeWidth={8}><rect x={-760} y={-260} width={1520} height={520} rx={20} fill="#22252e" />
    <text x={-380} y={-140} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={84} fill="#f1e8d4" stroke="none" letterSpacing={6}>DEUTSCHLAND</text>
    <text x={380} y={-140} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={84} fill="#f1e8d4" stroke="none" letterSpacing={6}>UNGARN</text>
    <rect x={-520} y={-80} width={280} height={280} fill="#0c0d10" /><rect x={240} y={-80} width={280} height={280} fill="#0c0d10" />
    <text x={-380} y={160} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={260} fill="#ffd27a" stroke="none">{a}</text>
    <text x={380} y={160} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={260} fill="#ffd27a" stroke="none">{b}</text>
    <text y={90} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={140} fill="#f1e8d4" stroke="none">:</text></g>
  <rect width={1920} height={1080} fill="#fff" opacity={flash} /></g>;

// 1 the town is now split
const S1: React.FC<P> = ({d}) => <Fx d={d} push={0.1} shake={[[1.0, 1.4, 14]]}><Svg><OldTownMap split={useIn(0.1, 1.0, Easing.out(Easing.cubic))} /><Corner text="HERZOGENAURACH · 1950ER" /></Svg></Fx>;
// 2 this side: adidas
const S2: React.FC<P> = ({d}) => <Fx d={d} at={[960, 330]} base={1.6} push={0.05} whip={-1}><Svg><OldTownMap split={1} /><Pop text="adidas" x={960} y={300} at={0.1} size={130} color="#cfe0ff" rot={0} /></Svg></Fx>;
// 3 the other side: PUMA
const S3: React.FC<P> = ({d}) => <Fx d={d} at={[960, 760]} base={1.6} push={0.05} whip={1}><Svg><OldTownMap split={1} /><Pop text="PUMA" x={960} y={800} at={0.1} size={130} color="#ffd0cc" rot={0} /></Svg></Fx>;
// 4 each side its own bakers, pubs, football clubs
const S4: React.FC<P> = ({d}) => <Fx d={d} push={0.06}><Svg><Split
  left={<><Town river={false} /><rect x={0} width={1920} height={1080} fill={BLUE} opacity={0.18} /><ShopSign x={700} y={420} text="BÄCKER" c={BLUE} at={0.2} /><ShopSign x={1180} y={560} text="KNEIPE" c={BLUE} at={1.0} /><ShopSign x={900} y={720} text="FC" c={BLUE} at={2.0} /></>}
  right={<><Town river={false} /><rect x={0} width={1920} height={1080} fill={RED} opacity={0.18} /><ShopSign x={760} y={420} text="BÄCKER" c={RED} at={0.4} /><ShopSign x={1180} y={560} text="KNEIPE" c={RED} at={1.2} /><ShopSign x={940} y={720} text="FC" c={RED} at={2.2} /></>} /></Svg></Fx>;
// 5 they say: adidas people don't buy from the PUMA butcher
const S5: React.FC<P> = ({d}) => { const t = useT(); const k = useIn(1.2, d);
  return <Fx d={d} at={[960, 640]} push={0.08} whip={-1}><Svg><Town river={false} /><rect width={1920} height={1080} fill={RED} opacity={0.12} />
    <g stroke={INK} strokeWidth={6}><rect x={1100} y={460} width={560} height={400} fill="#efe4cc" /><rect x={1180} y={600} width={160} height={260} fill="#6b4428" /><rect x={1400} y={600} width={200} height={140} fill="#bfe0ee" /></g>
    <ShopSign x={1380} y={430} text="METZGEREI" c={RED} at={0} />
    <g transform={`translate(${900 - k * 700} 900) scale(-1 1)`}><Figure ph={k > 0 ? t * 7 : 0} gait="walk" s={0.75} color="#1c2a48" /></g>
    <Label text="ADIDAS-MANN" x={460} y={300} tx={880 - k * 700} ty={560} at={0.3} /><Corner text="MAN SAGT …" /></Svg></Fx>; };
// 6 two strangers meet and first look down
const Strangers: React.FC = () => <><Town river={false} />
  <g transform="translate(700 1040)"><Adult who="christoph" outfit="shirt" face={{mouth: 'flat', look: 6, brow: 'up'}} /></g>
  <g transform="translate(1220 1040)"><g transform="scale(-1 1)"><Adult who="runner" outfit="suit" face={{mouth: 'flat', look: 6, brow: 'up'}} /></g></g></>;
const S6: React.FC<P> = ({d}) => { const k = useIn(1.4, 2.2); return <Fx d={d} at={[960, 640]} push={0.08}><Svg><Strangers />
  <g fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="14 10" opacity={k}><path d="M720 590 Q760 800 760 980" /><path d="M1200 590 Q1160 800 1160 980" /></g>
  <Pop text="?" x={960} y={330} at={0.3} size={180} rot={0} /></Svg></Fx>; };
// 7 at the shoes
const S7: React.FC<P> = ({d}) => <Fx d={d} at={[960, 700]} push={0.1} flash><Svg><rect width={1920} height={1080} fill="#8d8478" /><rect y={820} width={1920} height={260} fill="#6f675c" />
  <Shoe x={620} y={820} s={1.5} kind="work" stripes={3} color="#2a2a30" /><g transform="translate(1300 820) scale(-1 1)"><Shoe x={0} y={0} s={1.5} kind="work" color="#7a2a24" /></g>
  <Label text="SCHUHE" x={960} y={250} tx={960} ty={600} at={0.1} /></Svg></Fx>;
// 8 only then they know whether they talk
const S8: React.FC<P> = ({d}) => { const p = usePop(0.6), q = usePop(1.2); return <Fx d={d} at={[960, 560]} base={1.35} push={0.06}><Svg><Strangers />
  {p > 0.01 && <Bubble text="Hmpf." x={560} y={330} w={200} tail={[90, 100]} scale={p * 0.9} />}{q > 0.01 && <Bubble text="Pff." x={1360} y={330} w={180} tail={[-90, 100]} scale={q * 0.9} />}</Svg></Fx>; };
// 9 you and Rudolf: not a word
const S9: React.FC<P> = ({d}) => <Fx d={d} at={[960, 640]} push={0.12} whip={1}><Svg><SilDefs />
  <defs><linearGradient id="sun5" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#2a1a4a" /><stop offset={0.55} stopColor="#d4604a" /><stop offset={1} stopColor="#ffb85a" /></linearGradient></defs>
  <rect width={1920} height={1080} fill="url(#sun5)" /><circle cx={960} cy={720} r={170} fill="#ffe0a0" />
  <path d="M0 820 L1920 820 L1920 1080 L0 1080Z" fill="#1a1426" /><path d="M820 820 Q960 900 900 1080 L1060 1080 Q1020 900 1100 820Z" fill="#6f9fb4" opacity={0.55} />
  <g transform="translate(520 830) scale(0.8)" filter="url(#sil)"><Adult who="adi" outfit="suit" /></g><g transform="translate(1400 830) scale(0.8)" filter="url(#sil)"><Adult who="rudolf" /></g>
  <Pop text="KEIN WORT." x={960} y={300} at={0.4} size={130} rot={0} /></Svg></Fx>;
// 10 but you work, as always
const S10: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 540]} push={0.08} whip={-1}><PovSew t={t} k={Math.min(1, t / 1.8)} /></Fx>; };
// 11 1952: a football boot with screw-in studs registered
const S11: React.FC<P> = ({d}) => { const s = usePop(2.2, 13); return <Fx d={d} at={[960, 540]} push={0.06} whip={1}><Svg><Desk>
  <text x={0} y={-300} textAnchor="middle" fontFamily="Pirata One" fontSize={64} fill="#2a2420">Gebrauchsmuster</text>
  <g transform="translate(-60 40) scale(0.85)"><Shoe x={0} y={-60} s={1.6} kind="boot" /><g transform="translate(0 210) scale(0.55)"><Sole t={0} /></g></g>
  <text x={230} y={-130} fontFamily="Permanent Marker" fontSize={32} fill="#2a2420">Fußballschuh</text><text x={230} y={-88} fontFamily="Permanent Marker" fontSize={32} fill="#2a2420">mit Schraubstollen</text></Desk>
  {s > 0.01 && <Stamp text="1952" x={1460} y={820} scale={(2 - s) * 0.85} rot={-10} size={80} />}<Label text="SCHRAUBSTOLLEN" x={420} y={230} tx={820} ty={760} at={0.6} /></Svg></Fx>; };
// 12 studs you can swap depending on the weather
const S12: React.FC<P> = ({d}) => { const t = useT(); const o = useIn(0.2, 0.9); const rain = t > 1.1;
  return <Fx d={d} at={[960, 540]} push={0.08}><Svg><rect width={1920} height={1080} fill="#3a3a44" />
    <g transform="translate(900 580)"><Sole t={Math.min(t, 0.9)} out={o} /></g>
    <g transform="translate(1600 260)">{rain ? <g><ellipse rx={120} ry={60} fill="#9aa0b0" stroke={INK} strokeWidth={6} />{[0, 1, 2, 3].map((i) => <line key={i} x1={-60 + i * 40} y1={70} x2={-75 + i * 40} y2={130} stroke="#8fc0ff" strokeWidth={8} strokeLinecap="round" />)}</g>
      : <g><circle r={70} fill="#ffd84a" stroke={INK} strokeWidth={6} />{Array.from({length: 8}, (_, i) => <line key={i} x1={Math.cos(i * 0.785) * 90} y1={Math.sin(i * 0.785) * 90} x2={Math.cos(i * 0.785) * 120} y2={Math.sin(i * 0.785) * 120} stroke="#ffd84a" strokeWidth={8} />)}</g>}</g>
    <Pop text={rain ? 'REGEN: LANGE STOLLEN' : 'SONNE: KURZE STOLLEN'} x={900} y={980} at={rain ? 1.1 : 0.1} size={70} rot={0} /></Svg></Fx>; };
// 13 adviser to Sepp Herberger, the national coach
const S13: React.FC<P> = ({d}) => <Fx d={d} at={[960, 640]} push={0.08} whip={-1}><Svg><Pitch rain={false} />
  <g transform="translate(700 1040)"><Adult who="adi" outfit="suit" face={{mouth: 'smile', look: 6}} /></g>
  <g transform="translate(1180 1040)"><g transform="scale(-1 1)"><Adult who="christoph" outfit="suit" face={{mouth: 'smile', look: 6}} /></g></g>
  <Label text="SEPP HERBERGER" sub="Bundestrainer" x={1500} y={260} tx={1210} ty={470} at={0.3} /><Label text="DU" x={380} y={260} tx={680} ty={470} at={1.2} /></Svg></Fx>;
// 14 1954: World Cup final in Bern
const S14: React.FC<P> = ({d}) => <Fx d={d} at={[960, 520]} push={0.1} flash><Svg><Pitch rain /><City name="BERN" sub="WM-FINALE · 1954" x={960} y={260} at={0.15} /><Corner text="4. JULI 1954" /></Svg></Fx>;
// 15 Germany vs Hungary, the best team in the world
const S15: React.FC<P> = ({d}) => <Fx d={d} at={[960, 540]} push={0.06} whip={1}><Svg><Scoreboard a="0" b="0" /><Label text="BESTE MANNSCHAFT DER WELT" x={1250} y={930} tx={1340} ty={340} at={1.2} size={30} /></Svg></Fx>;
// 16 it pours with rain
const S16: React.FC<P> = ({d}) => <Fx d={d} at={[960, 640]} base={1.3} push={0.1} shake={[[0, 0.3, 6]]}><Svg><Pitch rain /><rect width={1920} height={1080} fill="#2a3a50" opacity={0.35} /><Pop text="REGEN." x={960} y={430} at={0.1} size={150} rot={0} /></Svg></Fx>;
// 17 they say: in the dressing room you screw longer studs under the boots
const S17: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 640]} push={0.08} whip={-1}><Svg><Washroom k={1} /><rect width={1920} height={1080} fill="#2a3040" opacity={0.3} />
  <Bench x={960} y={780} w={1100} />{[0, 1, 2, 3, 4].map((i) => <Shoe key={i} x={560 + i * 200} y={775} s={0.45} kind="boot" stripes={3} />)}
  <g transform="translate(960 620)"><Sole t={t} out={0} /></g>
  <g transform={`translate(1340 700) rotate(${Math.sin(t * 10) * 25})`} stroke={INK} strokeWidth={5}><rect x={-12} y={-150} width={24} height={150} fill="#8a8a92" /><circle cy={-160} r={30} fill="none" strokeWidth={14} stroke="#8a8a92" /></g>
  <Corner text="MAN ERZÄHLT SICH …" /><Label text="LÄNGERE STOLLEN" x={420} y={250} tx={760} ty={560} at={0.5} /></Svg></Fx>; };
// 18 Germany wins 3:2
const S18: React.FC<P> = ({d}) => { const t = useT(); const fl = Math.max(0, 1 - t * 3); const conf = Array.from({length: 60}, (_, i) => i);
  return <Fx d={d} at={[960, 540]} push={0.08} shake={[[0, 0.5, 14]]}><Svg><Scoreboard a="3" b="2" flash={fl * 0.8} />
    {conf.map((i) => <rect key={i} x={(i * 97) % 1920} y={((i * 53) % 400) - 200 + t * 500} width={18} height={30} fill={['#ffd27a', '#fff', '#d0262b', '#2f6bd0'][i % 4]} transform={`rotate(${i * 37 + t * 200} ${(i * 97) % 1920} ${((i * 53) % 400) - 200 + t * 500})`} />)}</Svg></Fx>; };
// 19 the miracle of Bern
const S19: React.FC<P> = ({d}) => <Fx d={d} at={[960, 420]} push={0.1} flash><Svg><Headline title="WELTMEISTER!" sub="Das Wunder von Bern" date="5. Juli 1954" /></Svg></Fx>;
// 20 you didn't invent screw-in studs, they existed before
const S20: React.FC<P> = ({d}) => { const s = usePop(1.4, 13); return <Fx d={d} at={[960, 540]} push={0.06} whip={1}><Svg><Desk>
  <text x={0} y={-300} textAnchor="middle" fontFamily="Pirata One" fontSize={60} fill="#5a4a36">Ältere Patente</text>
  <g opacity={0.75} transform="translate(-260 0) scale(0.6)"><Sole t={0} /></g><g opacity={0.75} transform="translate(300 60) scale(0.5) rotate(8)"><Sole t={0} /></g></Desk>
  {s > 0.01 && <Stamp text="SCHON VORHER" x={1040} y={820} scale={(2 - s) * 0.8} rot={-8} size={72} />}</Svg></Fx>; };
// 21 but that day they are on the feet of world champions (muddy boots in the rain)
export const S21: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 760]} base={1.1} push={0.1}><Svg><Pitch rain />
  <rect width={1920} height={1080} fill="#ffcf7a" opacity={0.12} />
  {[0, 1, 2].map((i) => <g key={i} transform={`translate(${520 + i * 440} ${880 - Math.abs(Math.sin(t * 5 + i)) * 30})`}><Shoe x={0} y={0} s={1.2} kind="boot" stripes={3} /><ellipse cx={0} cy={40} rx={160} ry={20} fill="#3a2a1a" opacity={0.5} /></g>)}
  <Label text="WELTMEISTER" x={960} y={250} tx={960} ty={720} at={0.3} /></Svg></Fx>; };
// 22 the whole world sees three stripes
export const S22: React.FC<P> = ({d}) => { const k = useIn(0.1, d - 0.8); const o = useIn(d - 0.9, d);
  return <Fx d={d} at={[1000, 480]} push={0.08}><Svg><WorldMap k={k} /><rect width={1920} height={1080} fill="#000" opacity={0.25} />
    <Shoe x={960} y={640} s={1.8} kind="boot" stripes={3} /><Pop text="DREI STREIFEN" x={960} y={330} at={0.3} size={120} rot={0} />
    <rect width={1920} height={1080} fill="#000" opacity={o} /></Svg></Fx>; };

export const KAP: [string, number, React.FC<P>][] = [
  ['Kapitel V', 0, () => <Card />],
  ['Geteilt', 4.08, S1], ['adidas', 6.27, S2], ['PUMA', 8.49, S3], ['Bäcker', 10.04, S4], ['Metzger', 14.18, S5], ['Fremde', 18.17, S6], ['Schuhe', 22.32, S7], ['Reden', 23.68, S8],
  ['Kein Wort', 26.56, S9], ['Arbeit', 29.26, S10], ['1952', 31.19, S11], ['Wetter', 35.94, S12], ['Herberger', 38.25, S13], ['Bern', 41.92, S14], ['Ungarn', 45.78, S15],
  ['Regen', 49.31, S16], ['Kabine', 50.97, S17], ['3:2', 55.29, S18], ['Wunder', 58.05, S19], ['Schon vorher', 59.95, S20], ['Weltmeister', 63.13, S21], ['Welt', 67.16, S22],
];
export const TOTAL5V2 = 71.7;
const PAPER = new Set(['1952', 'Wunder', 'Schon vorher']);
export const Teil5v2: React.FC = () => <AbsoluteFill style={{background: '#000'}}>{KAP.map(([name, from, C], i) => {
  const to = i + 1 < KAP.length ? KAP[i + 1][1] : TOTAL5V2;
  return <Sequence key={name} name={name} from={Math.round(from * FPS)} durationInFrames={Math.round(to * FPS) - Math.round(from * FPS)}><C d={to - from} />
    {name !== 'Kapitel V' && <><TopDark /><Dust n={PAPER.has(name) ? 12 : 18} /><Vignette /><Watermark /></>}</Sequence>;
})}</AbsoluteFill>;
