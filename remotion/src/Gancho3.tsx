// Test v2: fast hook with reference-style camera language (close-ups, POV, silhouettes, arrow labels, dashed "future" outlines)
import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame} from 'remotion';
import './fonts';
import {Adult, INK, Kid, Place} from './art';
import {Crib, Dust, Vignette} from './sets';
import {Parlour, Shoe, TownMap, Washroom} from './sets2';
import {Stadium, Track} from './sets3';
import {Fx} from './Gancho2';
import {FPS, Svg, TopDark, useIn, usePop, useT, Watermark} from './Video';

type P = {d: number};
const SKIN = '#e9b991', DARK = '#8a5a3c';

// ---------- graphic devices ----------
export const SilDefs: React.FC = () => <defs><filter id="sil"><feColorMatrix type="matrix" values="0 0 0 0 0.05  0 0 0 0 0.04  0 0 0 0 0.07  0 0 0 1 0" /></filter></defs>;
export const Rim: React.FC<{c?: string; children: React.ReactNode}> = ({c = '#ffb35a', children}) => <g style={{filter: `drop-shadow(0 0 6px ${c}) drop-shadow(0 0 18px ${c})`}}>{children}</g>;
// white label with a hand-drawn arrow to a target
export const Label: React.FC<{text: string; sub?: string; x: number; y: number; tx: number; ty: number; at?: number; rot?: number; size?: number}> = ({text, sub, x, y, tx, ty, at = 0, rot = -3, size = 34}) => {
  const p = usePop(at, 10), a = useIn(at + 0.1, at + 0.4);
  if (p < 0.01) return null;
  const w = text.length * size * 0.62 + 50, mx = (x + tx) / 2 + (ty - y) * 0.25, my = (y + ty) / 2 - (tx - x) * 0.25;
  const ang = Math.atan2(ty - my, tx - mx);
  return <g>
    <path d={`M${x} ${y + (ty > y ? 40 : -40)} Q${mx} ${my} ${tx} ${ty}`} fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - a} style={{filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.6))'}} />
    {a > 0.95 && <path d={`M${tx} ${ty} l${-22 * Math.cos(ang - 0.5)} ${-22 * Math.sin(ang - 0.5)} M${tx} ${ty} l${-22 * Math.cos(ang + 0.5)} ${-22 * Math.sin(ang + 0.5)}`} stroke="#fff" strokeWidth={6} strokeLinecap="round" />}
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${p})`}>
      <rect x={-w / 2} y={-size * 0.9} width={w} height={size * (sub ? 2.0 : 1.5)} rx={10} fill="#fbf9f2" stroke={INK} strokeWidth={5} />
      <text y={size * 0.25} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={size} fill={INK}>{text}</text>
      {sub && <text y={size * 0.85} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={size * 0.5} fill="#5a4a36">{sub}</text>}
    </g>
  </g>;
};
// big location title (city + sub line)
export const City: React.FC<{name: string; sub: string; x?: number; y?: number; at?: number}> = ({name, sub, x = 1500, y = 200, at = 0.2}) => {
  const p = usePop(at, 11);
  return p > 0.01 ? <g transform={`translate(${x} ${y}) scale(${p}) rotate(-2)`}>
    <text textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={96} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke" letterSpacing={3}>{name}</text>
    <text y={50} textAnchor="middle" fontFamily="Oswald" fontWeight={600} fontSize={34} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke" letterSpacing={6}>{sub}</text></g> : null;
};
export const Corner: React.FC<{text: string}> = ({text}) => <Place text={text} />;
// dashed white outline of something that does not exist yet
export const Dashed: React.FC<{k: number; children: React.ReactNode}> = ({k, children}) => (
  <g opacity={k} fill="rgba(200,225,255,0.18)" stroke="#e8f2ff" strokeWidth={6} strokeDasharray="16 10" strokeLinejoin="round" style={{filter: 'drop-shadow(0 0 8px #9cc8ff)'}}>{children}</g>
);
export const ShoeOutline: React.FC = () => <g><path d="M-230 40 L-230 -30 Q-225 -95 -120 -110 L-20 -150 Q40 -165 70 -120 Q120 -60 230 -30 Q260 -10 250 40Z" />{[-170, -90, -10, 70, 150, 220].map((x) => <path key={x} d={`M${x} 40 l10 34 l10 -34`} fill="none" />)}
  {[0, 1, 2].map((i) => <path key={i} d={`M${-60 + i * 50} -130 L${0 + i * 50} 20`} fill="none" />)}</g>;
const FactoryOutline: React.FC = () => <g><rect x={-360} y={-200} width={720} height={330} /><path d="M-390 -195 L0 -360 L390 -195Z" /><rect x={-300} y={-150} width={600} height={90} /><rect x={-60} y={10} width={120} height={120} />
  <text y={-90} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={56} fill="#e8f2ff" stroke="none" letterSpacing={4}>SCHUHFABRIK</text></g>;
// VHS rewind overlay
export const Rewind: React.FC<{t: number}> = ({t}) => <g>
  {Array.from({length: 9}, (_, i) => <rect key={i} x={0} y={(i * 140 + t * 2600) % 1180 - 60} width={1920} height={10 + (i % 3) * 8} fill="#fff" opacity={0.14} />)}
  <text x={1840} y={110} textAnchor="end" fontFamily="Oswald" fontWeight={700} fontSize={56} fill="#fff" opacity={Math.floor(t * 4) % 2 ? 1 : 0.5}>◀◀ ZURÜCK</text>
</g>;

// ---------- sets ----------
export const NightNursery: React.FC<{rudi?: number; shadow?: number}> = ({rudi = 0, shadow = 0}) => (
  <Svg><Parlour />
    <rect width={1920} height={1080} fill="#101a44" opacity={0.62} />
    <defs><radialGradient id="lampg"><stop offset={0} stopColor="#ffd98a" stopOpacity={0.55} /><stop offset={1} stopColor="#ffd98a" stopOpacity={0} /></radialGradient></defs><circle cx={1330} cy={700} r={560} fill="url(#lampg)" />
    <g transform="translate(1330 780)" stroke={INK} strokeWidth={4}><rect x={-60} y={0} width={120} height={160} fill="#6b4a30" /><path d="M-50 -100 L50 -100 L70 -20 L-70 -20Z" fill="#f4d48a" /><rect x={-6} y={-20} width={12} height={20} fill="#3a2a20" /></g>
    {shadow > 0 && <g transform={`translate(1450 ${1180 - shadow * 120}) scale(2.4)`} opacity={0.85 * shadow}><g filter="url(#sil)"><Kid age="kid" /></g></g>}
    <Crib x={960} y={1000} /><g transform="translate(960 830) scale(0.95)"><Kid age="baby" face={{mouth: 'o'}} /></g><Crib x={960} y={1000} front />
    {rudi > 0 && <g transform={`translate(1430 ${1000 + (1 - rudi) * 420}) scale(0.85)`}><g transform="scale(-1 1)"><Kid age="kid" outfit="#6a4a2e" face={{mouth: 'grin', brow: 'angry', look: 7}} /></g></g>}
  </Svg>
);
// POV: your hands sewing a shoe on the workbench
export const PovSew: React.FC<{t: number}> = ({t}) => {
  const n = Math.sin(t * 7) ;
  const hand = (sleeve: string) => <g stroke={INK} strokeWidth={5}>
    <path d="M0 0 L-40 -260 Q-30 -300 10 -300 L60 -300 Q90 -290 80 -250 L60 0Z" fill={sleeve} />
    <ellipse cx={20} cy={-330} rx={62} ry={52} fill={SKIN} />
    {[-30, 0, 30, 58].map((x, i) => <rect key={i} x={x - 4} y={-420 + Math.abs(x) * 0.3} width={26} height={70} rx={13} fill={SKIN} />)}
  </g>;
  return <Svg>
    <rect width={1920} height={1080} fill="#7a5236" />
    {Array.from({length: 9}, (_, i) => <line key={i} x1={0} x2={1920} y1={60 + i * 130} y2={40 + i * 130} stroke="#5e3e28" strokeWidth={6} />)}
    <ellipse cx={900} cy={420} rx={760} ry={440} fill="#ffd58a" opacity={0.18} />
    <Shoe x={960} y={560} s={2.3} kind="work" rot={-6} />
    <path d={`M1080 480 Q${1200 + n * 60} ${380 - n * 30} ${1290 + n * 90} ${560 - n * 80}`} fill="none" stroke="#f1ede2" strokeWidth={4} />
    <g transform="translate(560 1140) rotate(28)">{hand('#7d8fa3')}</g>
    <g transform={`translate(${1380 + n * 90} ${1150 - n * 80}) rotate(-34)`}>{hand('#7d8fa3')}<line x1={30} y1={-430} x2={-20} y2={-560} stroke="#d8d8de" strokeWidth={6} /></g>
  </Svg>;
};
// close-up of running spikes on the track
const Spikes: React.FC<{t: number}> = ({t}) => {
  const ph = t * 9;
  const leg = (o: number) => { const s = Math.sin(ph + o), up = Math.max(0, Math.cos(ph + o)); return <g transform={`translate(${960 + s * 330} ${820 - up * 90})`}>
    <rect x={-36} y={-900} width={72} height={830} rx={30} fill={DARK} stroke={INK} strokeWidth={5} /><rect x={-40} y={-120} width={80} height={40} rx={10} fill="#f4f4f4" stroke={INK} strokeWidth={4} />
    <Shoe x={10} y={0} s={2.0} kind="spike" /></g>; };
  return <Svg><Track t={t * 2} /><rect width={1920} height={1080} fill="#ff8a3a" opacity={0.12} />
    {Array.from({length: 8}, (_, i) => <rect key={i} x={(1920 - ((t * 2600 + i * 400) % 2400))} y={150 + i * 110} width={260} height={8} fill="#fff" opacity={0.45} />)}
    {leg(Math.PI)}{leg(0)}</Svg>;
};

// ---------- shots ----------
const A1: React.FC<P> = ({d}) => { const p = usePop(0.15, 10);
  return <Fx d={d} at={[960, 470]} base={1} push={0.06} flash><Svg><rect width={1920} height={1080} fill="#1a1210" /><ellipse cx={960} cy={560} rx={700} ry={520} fill="#ff9a4a" opacity={0.22} />
    <Rim><g transform="translate(960 1720) scale(2.6)"><Adult who="adi" outfit="apron" face={{mouth: 'smile', look: 0}} /></g></Rim>
    {p > 0.01 && <g transform={`translate(420 520) scale(${p}) rotate(-3)`}><text textAnchor="middle" fontFamily="Pirata One" fontSize={130} fill="#f1e8d4" stroke={INK} strokeWidth={10} paintOrder="stroke">Adi Dassler</text>
      <text y={64} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={40} fill="#f1e8d4" stroke={INK} strokeWidth={6} paintOrder="stroke">(das bist du)</text></g>}</Svg></Fx>; };
const A2: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 520]} base={1.05} push={0.1} whip={1}><PovSew t={t} /><Svg><Label text="DEINE ERSTEN SCHUHE" x={560} y={190} tx={830} ty={430} at={0.3} /></Svg></Fx>; };
const A3: React.FC<P> = ({d}) => { const t = useT(); const k = useIn(0.5, 1.4);
  return <Fx d={d} at={[960, 600]} push={0.1} whip={-1}><Svg><Washroom k={k} t={t} />
    <g transform="translate(1250 1040)"><Adult who="adi" outfit="apron" face={{mouth: 'smile', look: -6}} /></g>
    <City name="HERZOGENAURACH" sub="FRANKEN · 1920" x={760} y={190} at={0.15} />
    <Label text="MAMAS WASCHKÜCHE" x={520} y={440} tx={520} ty={760} at={0.6} rot={2} />
    <Corner text="ADI DASSLER · HERZOGENAURACH" /></Svg></Fx>; };
const B1: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[960, 760]} base={1.0} push={0.1} whip={1}><Spikes t={t} /><Svg><Label text="DEINE SPIKES" x={1450} y={300} tx={1140} ty={760} at={0.25} /></Svg></Fx>; };
const B2: React.FC<P> = ({d}) => { const t = useT(); const x = 300 + t * 520;
  return <Fx d={d} at={[960, 640]} push={0.08} whip={-1}><Svg><SilDefs /><Stadium t={t} banner />
    <rect width={1920} height={1080} fill="#ff7a2a" opacity={0.35} style={{mixBlendMode: 'multiply'}} />
    <ellipse cx={1500} cy={520} rx={260} ry={260} fill="#ffd27a" opacity={0.55} />
    <g transform={`translate(${x} 1010) rotate(8)`} filter="url(#sil)"><Adult who="owens" /></g>
    <Label text="DER SCHNELLSTE MANN DER WELT" x={1300} y={150} tx={x + 60} ty={460} at={0.2} size={30} />
    <Corner text="BERLIN · 1936" /></Svg></Fx>; };
const C: React.FC<P> = ({d}) => { const k = useIn(0.15, 1.3, Easing.out(Easing.cubic));
  return <Fx d={d} push={0.1} shake={[[1.3, 1.9, 22]]} whip={-1}><Svg><TownMap split={k} />
    <Label text="ADIDAS" x={560} y={200} tx={760} ty={380} at={1.3} /><Label text="PUMA" x={1360} y={900} tx={1160} ty={720} at={1.5} />
    <Corner text="HERZOGENAURACH · 1948" /></Svg></Fx>; };
const D: React.FC<P> = ({d}) => { const s = useIn(0, d);
  return <Fx d={d} at={[960, 640]} push={0.12}><Svg><SilDefs />
    <defs><linearGradient id="sun" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#2a1a4a" /><stop offset={0.55} stopColor="#d4604a" /><stop offset={1} stopColor="#ffb85a" /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#sun)" /><circle cx={960} cy={700 + s * 40} r={170} fill="#ffe0a0" />
    <path d="M0 820 L1920 820 L1920 1080 L0 1080Z" fill="#1a1426" /><path d="M820 820 Q960 900 900 1080 L1060 1080 Q1020 900 1100 820Z" fill="#6f9fb4" opacity={0.55} />
    <g transform="translate(520 830) scale(0.8)" filter="url(#sil)"><Adult who="adi" outfit="suit" /></g>
    <g transform="translate(1400 830) scale(0.8)" filter="url(#sil)"><Adult who="rudolf" /></g>
    <Label text="DU" x={520} y={250} tx={520} ty={390} at={0.3} /><Label text="?" x={1400} y={250} tx={1400} ty={390} at={0.9} /></Svg></Fx>; };
const Eyes: React.FC = () => <Svg><rect width={1920} height={1080} fill="#0d0b10" />
  <g transform="translate(960 2030) scale(3.2)"><Adult who="rudolf" face={{mouth: 'frown', brow: 'angry', look: 0}} /></g>
  <defs><linearGradient id="eT" x1={0} y1={0} x2={0} y2={1}><stop offset={0.75} stopColor="#0d0b10" /><stop offset={1} stopColor="#0d0b10" stopOpacity={0} /></linearGradient>
    <linearGradient id="eB" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#0d0b10" stopOpacity={0} /><stop offset={0.25} stopColor="#0d0b10" /></linearGradient></defs>
  <rect width={1920} height={470} fill="url(#eT)" /><rect y={600} width={1920} height={480} fill="url(#eB)" /></Svg>;
const E: React.FC<P> = ({d}) => <Fx d={d} at={[960, 540]} push={0.08} flash shake={[[0, 0.5, 16]]}><Eyes /><Svg><Label text="DEIN BRUDER" x={1500} y={260} tx={1180} ty={520} at={0.2} /></Svg></Fx>;
const F: React.FC<P> = ({d}) => { const t = useT(); const y = Math.round(interpolate(t, [0.1, d - 0.3], [1978, 1900], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.quad)})); const w = useIn(d - 0.3, d);
  return <AbsoluteFill><Fx d={d} at={[960, 540]} base={1.1} push={-0.1} gray><Eyes /></Fx>
    <Svg><Rewind t={t} /><text x={960} y={610} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={240} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">{y}</text>
      <rect width={1920} height={1080} fill="#fff" opacity={w} /></Svg></AbsoluteFill>; };
const G: React.FC<P> = ({d}) => <Fx d={d} at={[960, 700]} base={1.25} push={0.1}><NightNursery />
  <Svg><Label text="DU" x={600} y={380} tx={850} ty={650} at={0.25} /><Corner text="HERZOGENAURACH · 3. NOVEMBER 1900" /></Svg>
  <AbsoluteFill style={{background: '#fff', opacity: interpolate(useCurrentFrame(), [0, 8], [1, 0], {extrapolateRight: 'clamp'})}} /></Fx>;
const H: React.FC<P> = ({d}) => { const a = useIn(0, 0.15), g = useIn(0.55, 1.0);
  return <Fx d={d} at={[960, 640]} base={1.55} push={0.06}><NightNursery /><Svg>
    <g transform={`translate(960 ${560 - g * 60}) scale(${0.75 + g * 0.2})`}><Dashed k={a * (1 - g)}><ShoeOutline /></Dashed></g></Svg></Fx>; };
const I: React.FC<P> = ({d}) => { const a = useIn(0, 0.15), g = useIn(0.55, 1.0);
  return <Fx d={d} at={[960, 560]} base={1.3} push={0.06}><NightNursery /><Svg>
    <g transform={`translate(960 ${430 - g * 60}) scale(${0.75 + g * 0.15})`}><Dashed k={a * (1 - g)}><FactoryOutline /></Dashed></g></Svg></Fx>; };
const J: React.FC<P> = ({d}) => { const p = useIn(0, d, Easing.inOut(Easing.cubic)); const sh = useIn(0.3, d);
  return <Fx d={d} at={[960 + 480 * p, 640]} base={1.35} push={0.04}><Svg><SilDefs /></Svg><NightNursery shadow={sh} /></Fx>; };
const K: React.FC<P> = ({d}) => <Fx d={d} at={[1250, 700]} base={1.35} push={0.08} whip={1}><Svg><SilDefs /></Svg><NightNursery rudi={1} />
  <Svg><Label text="DEIN GROSSER BRUDER" x={1500} y={260} tx={1430} ty={520} at={0.2} /></Svg></Fx>;
const L: React.FC<P> = ({d}) => { const p = usePop(0.05, 9);
  return <Fx d={d} at={[1430, 860]} base={2.1} push={0.05} flash shake={[[0, 0.45, 20]]}><Svg><SilDefs /></Svg><NightNursery rudi={1} />
    <Svg>{p > 0.01 && <text x={1430} y={640} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={120} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke" transform={`translate(1430 640) scale(${p}) translate(-1430 -640)`}>RUDOLF</text>}</Svg></Fx>; };
const M: React.FC<P> = ({d}) => { const a = usePop(0.0, 9), b = usePop(0.35, 9), c = usePop(0.7, 9); const o = useIn(d - 0.5, d);
  return <AbsoluteFill style={{background: '#0c0b0e'}}><Svg>
    {a > 0.01 && <text x={960} y={400} textAnchor="middle" fontFamily="Oswald" fontWeight={500} fontSize={64} fill="#b8ab8e" letterSpacing={6} transform={`translate(960 400) scale(${a}) translate(-960 -400)`}>WAS WÄRE, WENN DU ALS</text>}
    {b > 0.01 && <text x={960} y={590} textAnchor="middle" fontFamily="Pirata One" fontSize={190} fill="#f1e8d4" transform={`translate(960 560) scale(${b}) translate(-960 -560)`}>Adi Dassler</text>}
    {c > 0.01 && <text x={960} y={720} textAnchor="middle" fontFamily="Oswald" fontWeight={500} fontSize={64} fill="#b8ab8e" letterSpacing={6} transform={`translate(960 700) scale(${c}) translate(-960 -700)`}>GEBOREN WÄRST?</text>}
    <rect width={1920} height={1080} fill="#000" opacity={o} /></Svg></AbsoluteFill>; };

export const SHOTS_G3: [string, number, React.FC<P>][] = [
  ['Adi', 0, A1], ['Nähen', 1.95, A2], ['Waschküche', 3.45, A3], ['Spikes', 5.45, B1], ['Berlin', 6.85, B2], ['Stadt', 8.2, C], ['Fluss', 10.75, D], ['Augen', 13.4, E],
  ['Zurück', 15.27, F], ['Baby', 16.95, G], ['Keine Schuhe', 18.05, H], ['Keine Fabrik', 19.2, I], ['Schatten', 20.3, J], ['Großer Bruder', 21.78, K], ['Rudolf', 23.47, L], ['Titel', 25.0, M],
];
export const TOTAL_G3 = 28.0;
export const Gancho3: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {SHOTS_G3.map(([name, from, C], i) => {
      const to = i + 1 < SHOTS_G3.length ? SHOTS_G3[i + 1][1] : TOTAL_G3;
      return (
        <Sequence key={name} name={name} from={Math.round(from * FPS)} durationInFrames={Math.round(to * FPS) - Math.round(from * FPS)}>
          <C d={to - from} />
          {name !== 'Titel' && <><TopDark /><Dust n={18} /><Vignette /><Watermark /></>}
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
