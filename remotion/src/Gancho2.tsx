// Test: new fast-cut hook for "Was wäre, wenn du als Adi Dassler geboren wärst?" (reference-style pacing)
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, Sequence, useCurrentFrame} from 'remotion';
import './fonts';
import {Adult, INK, Kid, Tag} from './art';
import {Crib, Dust, Vignette} from './sets';
import {Bench, Hammer, Parlour, Shoe, Town, TownMap, Washroom} from './sets2';
import {FactoryFront, Track} from './sets3';
import {FPS, Svg, TopDark, useIn, usePop, useT, Watermark} from './Video';

type P = {d: number};
const ease = Easing.out(Easing.cubic);

// camera with punch-in on the cut, slow push, jump-zooms, whip-in, shake and flash
// FxCalm: inside it, Fx keeps only its framing (base/at); push, whip, shake, flash and the punch are left to the caller (camera-canal Cut/Move)
export const FxCalm = React.createContext(false);
export const Fx: React.FC<{d: number; at?: [number, number]; push?: number; base?: number; jumps?: [number, number][]; whip?: -1 | 0 | 1; shake?: [number, number, number][]; flash?: boolean; gray?: boolean; children: React.ReactNode}> =
  ({d, at = [960, 540], push = 0.08, base = 1, jumps = [], whip = 0, shake = [], flash = false, gray = false, children}) => {
    if (React.useContext(FxCalm)) { push = 0; whip = 0; shake = []; flash = false; }
    const f = useCurrentFrame(); const t = f / FPS;
    const punch = React.useContext(FxCalm) ? 1 : 1 + 0.16 * (1 - interpolate(f, [0, 7], [0, 1], {extrapolateRight: 'clamp', easing: ease}));
    const jump = jumps.reduce((s, [jt, js]) => (t >= jt ? s * js : s), 1);
    const s = base * (1 + push * Math.min(1, t / d)) * jump * punch;
    const w = whip ? 1 - interpolate(f, [0, 6], [0, 1], {extrapolateRight: 'clamp', easing: ease}) : 0;
    let sx = 0, sy = 0;
    for (const [a, b, amp] of shake) if (t >= a && t < b) { const k = 1 - (t - a) / (b - a); sx += (random(`x${f}`) - 0.5) * 2 * amp * k; sy += (random(`y${f}`) - 0.5) * 2 * amp * k; }
    const fl = flash ? interpolate(f, [0, 5], [0.85, 0], {extrapolateRight: 'clamp'}) : 0;
    return (
      <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
        <AbsoluteFill style={{transformOrigin: `${at[0]}px ${at[1]}px`, scale: `${s}`, translate: `${whip * w * 700 + sx}px ${sy}px`, filter: `${w > 0.02 ? `blur(${w * 18}px)` : ''} ${gray ? 'grayscale(1) contrast(1.15) brightness(0.8)' : ''}`}}>
          {children}
        </AbsoluteFill>
        {fl > 0 && <AbsoluteFill style={{background: '#fff', opacity: fl}} />}
      </AbsoluteFill>
    );
  };
export const Big: React.FC<{text: string; y?: number; size?: number; color?: string; at?: number}> = ({text, y = 540, size = 150, color = '#fff', at = 0}) => {
  const p = usePop(at, 9);
  return p > 0.01 ? <text x={960} y={y} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={size} fill={color} stroke={INK} strokeWidth={14} paintOrder="stroke" letterSpacing={4}
    transform={`translate(960 ${y}) scale(${p}) translate(-960 ${-y})`}>{text}</text> : null;
};
export const X: React.FC<{k: number; x?: number; y?: number; r?: number}> = ({k, x = 960, y = 540, r = 300}) => (
  <g stroke="#d0262b" strokeWidth={34} strokeLinecap="round" fill="none">
    <path d={`M${x - r} ${y - r} L${x + r} ${y + r}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, k * 2)} />
    <path d={`M${x + r} ${y - r} L${x - r} ${y + r}`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.max(0, k * 2 - 1)} />
  </g>
);

// 1a: Adi, name slam
const A1: React.FC<P> = ({d}) => <Fx d={d} at={[960, 560]} flash><Svg><Washroom k={1} />
  <g transform="translate(960 1060)"><Adult who="adi" outfit="apron" face={{mouth: 'grin'}} /></g>
  <Big text="ADI DASSLER" y={260} size={130} at={0.15} /></Svg></Fx>;
// 1b: first shoes, hammer close-up with jump zoom
const A2: React.FC<P> = ({d}) => { const t = useT(); return <Fx d={d} at={[760, 720]} base={1.5} jumps={[[0.7, 1.35]]} whip={1}><Svg><Washroom k={1} />
  <Bench x={760} y={740} /><Shoe x={720} y={735} s={0.7} kind="work" /><Hammer x={860} y={700} t={t * 1.6} /></Svg></Fx>; };
// 1c: the laundry room turns into a workshop
const A3: React.FC<P> = ({d}) => { const t = useT(); const k = useIn(0.4, 1.4); const tp = usePop(1.2); return <Fx d={d} at={[960, 600]} push={0.12} whip={-1}><Svg><Washroom k={k} t={t} />
  <g transform="translate(1250 1040)"><Adult who="adi" outfit="apron" face={{mouth: 'smile', look: -6}} /></g>
  {k > 0.5 && <Tag text="WASCHKÜCHE" x={960} y={180} scale={tp * 1.2} />}</Svg></Fx>; };
// 2: the fastest man in the world, jump to the shoes
const B: React.FC<P> = ({d}) => { const t = useT(); const x = 300 + t * 420; return <Fx d={d} at={[x, 960]} jumps={[[1.1, 1.8]]} whip={1} push={0.05}><Svg><Track t={t * 1.5} />
  <g transform={`translate(${x} 1000) rotate(5)`}><Adult who="owens" face={{mouth: 'flat', brow: 'calm', look: 6}} /></g></Svg></Fx>; };
// 3: a whole town split in two
const C: React.FC<P> = ({d}) => { const k = useIn(0.15, 1.3, ease); const p1 = usePop(1.3), p2 = usePop(1.5); return <Fx d={d} push={0.1} shake={[[1.3, 1.9, 22]]} whip={-1}><Svg><TownMap split={k} />
  {k > 0.98 && <><Tag text="ADIDAS" x={960} y={300} scale={p1 * 1.4} /><Tag text="PUMA" x={960} y={800} scale={p2 * 1.4} /></>}</Svg></Fx>; };
// 4: across the river, never again
const D: React.FC<P> = ({d}) => <Fx d={d} at={[960, 620]} push={0.14}><Svg><Town dusk />
  <rect width={1920} height={1080} fill="#1b1430" opacity={0.35} />
  <g transform="translate(560 1000) scale(0.9)"><Adult who="adi" outfit="suit" face={{mouth: 'frown', brow: 'angry', look: 8}} /></g>
  <g transform="translate(1360 1000) scale(0.9)"><g transform="scale(-1 1)"><Adult who="rudolf" face={{mouth: 'frown', brow: 'angry', look: 8}} /></g></g></Svg></Fx>;
// 5: your own brother — punch in on Rudolf
const RudolfFace: React.FC = () => <Svg><Town dusk /><rect width={1920} height={1080} fill="#1b1430" opacity={0.35} />
  <g transform="translate(1360 1000) scale(0.9)"><g transform="scale(-1 1)"><Adult who="rudolf" face={{mouth: 'frown', brow: 'angry', look: 8}} /></g></g></Svg>;
const E: React.FC<P> = ({d}) => <Fx d={d} at={[1360, 560]} base={2.2} push={0.06} flash shake={[[0, 0.5, 18]]}><RudolfFace />
  <Svg><Tag text="DEIN BRUDER" x={1360} y={300} scale={usePop(0.25) * 0.6} /></Svg></Fx>;
// 6: "but right now?" — freeze, rewind the years
const F: React.FC<P> = ({d}) => { const t = useT(); const y = Math.round(interpolate(t, [0.1, d - 0.15], [1978, 1900], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.quad)}));
  return <AbsoluteFill><Fx d={d} at={[1360, 560]} base={2.3} push={-0.05} gray><RudolfFace /></Fx>
    <Svg>{Array.from({length: 7}, (_, i) => <rect key={i} x={0} y={(i * 170 + t * 2400) % 1180 - 60} width={1920} height={14} fill="#fff" opacity={0.12} />)}
      <text x={960} y={600} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={240} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">{y}</text>
      <text x={960} y={720} textAnchor="middle" fontFamily="Oswald" fontWeight={600} fontSize={60} fill="#fff" opacity={0.85}>◀◀</text></Svg></AbsoluteFill>; };
// 7: you're a baby
const Nursery: React.FC<{rudi?: number}> = ({rudi = 0}) => <Svg><Parlour /><Crib x={960} y={1000} /><g transform="translate(960 830) scale(0.95)"><Kid age="baby" face={{mouth: 'o'}} /></g><Crib x={960} y={1000} front />
  {rudi > 0 && <g transform={`translate(1420 ${1000 + (1 - rudi) * 420}) scale(0.85)`}><g transform="scale(-1 1)"><Kid age="kid" outfit="#6a4a2e" face={{mouth: 'grin', look: 6}} /></g></g>}</Svg>;
const G: React.FC<P> = ({d}) => <Fx d={d} at={[960, 700]} base={1.25} push={0.1} flash whip={-1}><Nursery />
  <Svg><Tag text="3. NOVEMBER 1900" x={960} y={340} scale={usePop(0.3) * 1.1} /></Svg></Fx>;
// 8: no shoes
const H: React.FC<P> = ({d}) => <Fx d={d} push={0.08} whip={1}><Svg><rect width={1920} height={1080} fill="#e9dfc4" /><Shoe x={960} y={640} s={1.6} kind="spike" /><X k={useIn(0.15, 0.7)} r={260} /></Svg></Fx>;
// 9: no factory
const I: React.FC<P> = ({d}) => <Fx d={d} at={[960, 500]} push={0.08} whip={-1}><Svg><FactoryFront k={1} /><X k={useIn(0.15, 0.7)} y={500} r={330} /></Svg></Fx>;
// 10: and next to your crib? — pan to the empty right side
const J: React.FC<P> = ({d}) => { const p = useIn(0, d, Easing.inOut(Easing.cubic)); return <Fx d={d} at={[960 + 420 * p, 700]} base={1.35} push={0.05}><Nursery rudi={useIn(d - 0.5, d)} /></Fx>; };
// 11: your big brother
const K: React.FC<P> = ({d}) => <Fx d={d} at={[1380, 700]} base={1.4} push={0.08}><Nursery rudi={1} /></Fx>;
// 12: Rudolf — punch + name slam
const L: React.FC<P> = ({d}) => <Fx d={d} at={[1420, 790]} base={2.2} push={0.05} flash shake={[[0, 0.45, 20]]}><Nursery rudi={1} />
  <Svg><Tag text="RUDOLF" x={1420} y={600} scale={usePop(0.1) * 0.7} /></Svg></Fx>;
// 13: title slam
const M: React.FC<P> = ({d}) => { const a = usePop(0.0, 9), b = usePop(0.35, 9), c = usePop(0.7, 9); const o = useIn(d - 0.5, d);
  return <AbsoluteFill style={{background: '#0c0b0e'}}><Svg>
    {a > 0.01 && <text x={960} y={400} textAnchor="middle" fontFamily="Oswald" fontWeight={500} fontSize={64} fill="#b8ab8e" letterSpacing={6} transform={`translate(960 400) scale(${a}) translate(-960 -400)`}>WAS WÄRE, WENN DU ALS</text>}
    {b > 0.01 && <text x={960} y={590} textAnchor="middle" fontFamily="Pirata One" fontSize={190} fill="#f1e8d4" transform={`translate(960 560) scale(${b}) translate(-960 -560)`}>Adi Dassler</text>}
    {c > 0.01 && <text x={960} y={720} textAnchor="middle" fontFamily="Oswald" fontWeight={500} fontSize={64} fill="#b8ab8e" letterSpacing={6} transform={`translate(960 700) scale(${c}) translate(-960 -700)`}>GEBOREN WÄRST?</text>}
    <rect width={1920} height={1080} fill="#000" opacity={o} /></Svg></AbsoluteFill>; };

const SHOTS: [string, number, React.FC<P>][] = [
  ['Adi', 0, A1], ['Schuhe', 1.95, A2], ['Waschküche', 3.45, A3], ['Owens', 5.45, B], ['Stadt', 8.2, C], ['Fluss', 10.75, D], ['Bruder', 13.4, E],
  ['Zurück', 15.27, F], ['Baby', 16.95, G], ['Keine Schuhe', 18.05, H], ['Keine Fabrik', 19.2, I], ['Wiege', 20.3, J], ['Großer Bruder', 21.78, K], ['Rudolf', 23.47, L], ['Titel', 25.0, M],
];
export const TOTAL_G2 = 28.0;
export const Gancho2: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {SHOTS.map(([name, from, C], i) => {
      const to = i + 1 < SHOTS.length ? SHOTS[i + 1][1] : TOTAL_G2;
      return (
        <Sequence key={name} name={name} from={Math.round(from * FPS)} durationInFrames={Math.round(to * FPS) - Math.round(from * FPS)}>
          <C d={to - from} />
          {name !== 'Titel' && <><TopDark /><Dust n={20} /><Vignette /><Watermark /></>}
        </Sequence>
      );
    })}
  </AbsoluteFill>
);
