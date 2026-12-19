// Same 28 s hook as Gancho3, re-planned with the shot-director skill:
// one sealed move per shot (start, end, speed, holds), static shots for contrast, one held still moment,
// screen direction left->right for the running, no unmotivated white flashes, frame 0 composed.
import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame} from 'remotion';
import './fonts';
import {Adult, INK} from './art';
import {Dust, Vignette} from './sets';
import {Washroom} from './sets2';
import {Stadium} from './sets3';
import {Figure, OldTownMap} from './fx2';
import {City, Corner, Dashed, Eyes, FactoryOutline, Label, NightNursery, PovSew, Rewind, Rim, ShoeOutline, SilDefs, Spikes} from './Gancho3';
import {FPS, Svg, TopDark, useIn, usePop, useT, Watermark} from './Video';

type P = {d: number};
type Pt = [number, number];
const EO = Easing.out(Easing.cubic), EIO = Easing.inOut(Easing.cubic);

// sealed camera move: zoom z0->z1 and look-at c0->c1 between t0 and t1, held before and after; never shows outside the 1920x1080 world
export const Move: React.FC<{z: Pt; c?: [Pt, Pt]; t: Pt; ease?: (x: number) => number; blur?: boolean; gray?: boolean; children: React.ReactNode}> = ({z, c = [[960, 540], [960, 540]], t, ease = EIO, blur, gray, children}) => {
  const f = useCurrentFrame() / FPS;
  const k = interpolate(f, t, [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  const s = z[0] + (z[1] - z[0]) * k;
  const hw = 960 / s, hh = 540 / s;
  const cx = Math.min(1920 - hw, Math.max(hw, c[0][0] + (c[1][0] - c[0][0]) * k));
  const cy = Math.min(1080 - hh, Math.max(hh, c[0][1] + (c[1][1] - c[0][1]) * k));
  // motion blur only while a fast move is running
  const v = blur ? Math.abs(interpolate(f + 1 / FPS, t, [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease}) - k) : 0;
  return <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
    <AbsoluteFill style={{transformOrigin: '0 0', transform: `translate(${960 - cx * s}px, ${540 - cy * s}px) scale(${s})`,
      filter: `${v > 0.02 ? `blur(${Math.min(10, v * 60)}px)` : ''} ${gray ? 'grayscale(1) contrast(1.15) brightness(0.8)' : ''}`}}>{children}</AbsoluteFill>
  </AbsoluteFill>;
};

// 1 · 0.0 MCU Adi, warm rim · slow push 1.00->1.07 to the face, stops at 1.9 s · title holds
const S1: React.FC<P> = ({d}) => { const p = usePop(0.15, 10);
  return <><Move z={[1, 1.07]} c={[[960, 540], [960, 470]]} t={[0, d]} ease={EO}><Svg><rect width={1920} height={1080} fill="#1a1210" /><ellipse cx={960} cy={560} rx={700} ry={520} fill="#ff9a4a" opacity={0.22} />
    <Rim><g transform="translate(960 1720) scale(2.6)"><Adult who="adi" outfit="apron" face={{mouth: 'smile', look: 0}} /></g></Rim></Svg></Move>
    <Svg>{p > 0.01 && <g transform={`translate(420 520) scale(${p}) rotate(-3)`}><text textAnchor="middle" fontFamily="Pirata One" fontSize={130} fill="#f1e8d4" stroke={INK} strokeWidth={10} paintOrder="stroke">Adi Dassler</text>
      <text y={64} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={40} fill="#f1e8d4" stroke={INK} strokeWidth={6} paintOrder="stroke">(das bist du)</text></g>}</Svg></>; };
// 2 · POV insert, STATIC: the needle is the only motion
export const S2: React.FC<P> = () => { const t = useT(); return <><Move z={[1.05, 1.05]} c={[[960, 520], [960, 520]]} t={[0, 1]}><PovSew t={t} /></Move><Svg><Label text="DEINE ERSTEN SCHUHE" x={560} y={190} tx={830} ty={430} at={0.3} /></Svg></>; };
// 3 · geography: pull out from Adi at the tub (1.45) to the whole laundry (1.0) in 1.4 s, then hold; city title after the move lands
const S3: React.FC<P> = ({d}) => { const t = useT(); void d;
  return <><Move z={[1.45, 1]} c={[[1250, 640], [960, 540]]} t={[0, 1.4]} ease={EO}><Svg><Washroom k={1} t={t} /><g transform="translate(1250 1040)"><Adult who="adi" outfit="apron" face={{mouth: 'smile', look: -6}} /></g></Svg></Move>
    <Svg><City name="HERZOGENAURACH" sub="FRANKEN · 1920" x={700} y={140} at={0.9} /><Label text="MAMAS WASCHKÜCHE" x={520} y={440} tx={520} ty={760} at={1.2} rot={2} /><Corner text="ADI DASSLER · HERZOGENAURACH" /></Svg></>; };
// 4 · tracking close on the spikes: camera keeps pace (feet stay put), the track streaks right->left = running left->right
const S4: React.FC<P> = () => { const t = useT(); return <><Move z={[1, 1]} t={[0, 1]}><Spikes t={t} /></Move><Svg><Label text="DEINE SPIKES" x={1500} y={260} tx={1250} ty={700} at={0.25} /></Svg></>; };
// 5 · wide stadium, same screen direction: truck right with the runner (x 200->1040), runner small = scale of the stadium
export const S5: React.FC<P> = ({d}) => { const t = useT(); const x = 260 + t * 700;
  return <><Move z={[1.12, 1.12]} c={[[820, 560], [1100, 560]]} t={[0, d]} ease={(q) => q}><Svg><SilDefs /><Stadium t={t} banner />
    <rect width={1920} height={1080} fill="#ff7a2a" opacity={0.35} style={{mixBlendMode: 'multiply'}} /><ellipse cx={1500} cy={520} rx={260} ry={260} fill="#ffd27a" opacity={0.55} />
    <g transform={`translate(${x} 1000)`}><Figure ph={t * 11} gait="run" s={0.62} color="#1a1420" /></g>
    <Label text="DER SCHNELLSTE MANN DER WELT" x={1250} y={380} tx={x + 60} ty={600} at={0.25} size={30} /></Svg></Move>
    <Svg><Corner text="BERLIN · 1936" /></Svg></>; };
// 6 · overhead map, static; WHEN the crack finishes (1.3 s) one slow push 1.0->1.08 onto the river
export const S6: React.FC<P> = ({d}) => { const ce = Math.min(1.3, d * 0.7); const k = useIn(0.1, ce, EO);
  return <><Move z={[1, 1.08]} t={[ce, d]} ease={EO}><Svg><OldTownMap split={k} /></Svg></Move>
    <Svg><Label text="ADIDAS" x={620} y={230} tx={780} ty={400} at={ce} /><Label text="PUMA" x={1340} y={930} tx={1180} ty={720} at={ce + 0.15} /><Corner text="HERZOGENAURACH · 1948" /></Svg></>; };
// 7 · THE HELD MOMENT: locked-off wide, two silhouettes on opposite banks, nothing moves but the sun
export const S7: React.FC<P> = ({d}) => { const s = useIn(0, d);
  return <Svg><SilDefs />
    <defs><linearGradient id="sunC" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#2a1a4a" /><stop offset={0.55} stopColor="#d4604a" /><stop offset={1} stopColor="#ffb85a" /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#sunC)" /><circle cx={960} cy={700 + s * 30} r={170} fill="#ffe0a0" />
    <path d="M0 820 L1920 820 L1920 1080 L0 1080Z" fill="#1a1426" /><path d="M820 820 Q960 900 900 1080 L1060 1080 Q1020 900 1100 820Z" fill="#6f9fb4" opacity={0.55} />
    <g transform="translate(520 830) scale(0.8)" filter="url(#sil)"><Adult who="adi" outfit="suit" /></g>
    <g transform="translate(1400 830) scale(0.8)" filter="url(#sil)"><Adult who="rudolf" /></g>
    <Label text="DU" x={520} y={250} tx={520} ty={390} at={0.3} /><Label text="?" x={1400} y={250} tx={1400} ty={390} at={1.2} /></Svg>; };
// 8 · crash zoom onto the eyes: 1.0->1.55 in 0.22 s with motion blur, then dead still
const S8: React.FC<P> = () => <><Move z={[1, 1.55]} c={[[960, 540], [960, 530]]} t={[0, 0.22]} ease={EO} blur><Eyes /></Move><Svg><Label text="DEIN BRUDER" x={1500} y={230} tx={1240} ty={470} at={0.45} /></Svg></>;
// 9 · time move: rewind. picture runs backwards (zoom 1.55->1.0), years count down, ends on tape noise instead of a white flash
export const S9: React.FC<P> = ({d}) => { const t = useT(); const y = Math.round(interpolate(t, [0.1, d - 0.3], [1978, 1900], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.quad)})); const n = useIn(d - 0.25, d);
  return <><Move z={[1.55, 1]} c={[[960, 530], [960, 540]]} t={[0, d]} ease={Easing.in(Easing.quad)} gray><Eyes /></Move>
    <Svg><Rewind t={t} /><text x={960} y={610} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={240} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">{y}</text>
      {n > 0 && Array.from({length: 14}, (_, i) => <rect key={i} y={(i * 83 + t * 900) % 1080} width={1920} height={40} fill={i % 2 ? '#ddd' : '#555'} opacity={n * 0.8} />)}</Svg></>; };
// 10-12 · the crib, same locked frame three times: only the dashed "future" changes (rhythm by repetition)
const CRIB: [Pt, Pt] = [[960, 700], [960, 700]];
export const S10: React.FC<P> = () => <><Move z={[1.45, 1.45]} c={CRIB} t={[0, 1]}><NightNursery /></Move><Svg><Label text="DU" x={560} y={260} tx={880} ty={400} at={0.25} /><Corner text="HERZOGENAURACH · 3. NOVEMBER 1900" /></Svg></>;
const Future: React.FC<{factory?: boolean}> = ({factory}) => { const a = useIn(0, 0.15), g = useIn(0.55, 1.0);
  return <><Move z={[1.45, 1.45]} c={CRIB} t={[0, 1]}><NightNursery /></Move><Svg><g transform={`translate(960 ${(factory ? 400 : 470) - g * 50}) scale(${(factory ? 0.8 : 0.9) + g * 0.15})`}><Dashed k={a * (1 - g)}>{factory ? <FactoryOutline /> : <ShoeOutline />}</Dashed></g></Svg></>; };
const S11: React.FC<P> = () => <Future />;
const S12: React.FC<P> = () => <Future factory />;
// 13 · curiosity: pan right from the crib to the empty dark beside it (1.2 s), stop; a shadow grows into the stopped frame
export const S13: React.FC<P> = ({d}) => { const sh = useIn(0.9, d); return <Move z={[1.45, 1.45]} c={[[960, 700], [1400, 700]]} t={[0, 1.2]}><Svg><SilDefs /></Svg><NightNursery shadow={sh} shadowScale={1.8} /></Move>; };
// 14 · camera LOCKED (the pan already stopped here); the subject moves: he pops up beside the crib in 0.5 s, label after he lands
export const S14: React.FC<P> = () => { const r = useIn(0.1, 0.6, Easing.out(Easing.back(1.4)));
  return <><Move z={[1.8, 1.8]} c={[[1430, 780], [1430, 780]]} t={[0, 1]}><Svg><SilDefs /></Svg><NightNursery rudi={r} /></Move>
  <Svg><Label text="DEIN GROSSER BRUDER" x={1480} y={190} tx={1120} ty={440} at={0.75} /></Svg></>; };
// 15 · static close, the name lands
export const S15: React.FC<P> = () => { const p = usePop(0.05, 9);
  return <><Move z={[3.4, 3.4]} c={[[1441, 830], [1441, 830]]} t={[0, 1]}><Svg><SilDefs /></Svg><NightNursery rudi={1} /></Move>
    <Svg>{p > 0.01 && <text x={400} y={640} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={150} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke" transform={`translate(400 640) scale(${p}) translate(-400 -640)`}>RUDOLF</text>}</Svg></>; };
// 16 · title over the darkened nursery; slow pull out 1.15->1.0 under the words
export const S16: React.FC<P> = ({d}) => { const a = usePop(0.0, 9), b = usePop(0.35, 9), c = usePop(0.7, 9); const o = useIn(d - 0.5, d);
  return <AbsoluteFill style={{background: '#0c0b0e'}}><AbsoluteFill style={{filter: 'blur(6px) brightness(0.35)'}}><Move z={[1.15, 1]} c={[[1200, 700], [960, 540]]} t={[0, d]} ease={EO}><NightNursery rudi={1} /></Move></AbsoluteFill><Svg>
    {a > 0.01 && <text x={960} y={400} textAnchor="middle" fontFamily="Oswald" fontWeight={500} fontSize={64} fill="#b8ab8e" letterSpacing={6} transform={`translate(960 400) scale(${a}) translate(-960 -400)`}>WAS WÄRE, WENN DU ALS</text>}
    {b > 0.01 && <text x={960} y={590} textAnchor="middle" fontFamily="Pirata One" fontSize={190} fill="#f1e8d4" transform={`translate(960 560) scale(${b}) translate(-960 -560)`}>Adi Dassler</text>}
    {c > 0.01 && <text x={960} y={720} textAnchor="middle" fontFamily="Oswald" fontWeight={500} fontSize={64} fill="#b8ab8e" letterSpacing={6} transform={`translate(960 700) scale(${c}) translate(-960 -700)`}>GEBOREN WÄRST?</text>}
    <rect width={1920} height={1080} fill="#000" opacity={o} /></Svg></AbsoluteFill>; };

export const SHOTS_CINE: [string, number, React.FC<P>][] = [
  ['Adi', 0, S1], ['Nähen', 1.95, S2], ['Waschküche', 3.45, S3], ['Spikes', 5.45, S4], ['Berlin', 6.85, S5], ['Stadt', 8.2, S6], ['Fluss', 10.75, S7], ['Augen', 13.4, S8],
  ['Zurück', 15.27, S9], ['Baby', 16.95, S10], ['Keine Schuhe', 18.05, S11], ['Keine Fabrik', 19.2, S12], ['Schatten', 20.3, S13], ['Großer Bruder', 21.78, S14], ['Rudolf', 23.47, S15], ['Titel', 25.0, S16],
];
export const TOTAL_CINE = 28.0;
export const GanchoCine: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {SHOTS_CINE.map(([name, from, C], i) => {
      const to = i + 1 < SHOTS_CINE.length ? SHOTS_CINE[i + 1][1] : TOTAL_CINE;
      return <Sequence key={name} name={name} from={Math.round(from * FPS)} durationInFrames={Math.round(to * FPS) - Math.round(from * FPS)}>
        <C d={to - from} />{name !== 'Titel' && <><TopDark /><Dust n={18} /><Vignette /><Watermark /></>}
      </Sequence>;
    })}
  </AbsoluteFill>
);

// ---------- MIX: shot-director framing/moves + the old cut transitions (punch-in, whip, flash, shake) ----------
export type Entry = {punch?: boolean; whip?: -1 | 1; flash?: boolean; shake?: [number, number, number]; whiteIn?: boolean; whiteOut?: boolean};
// rules (camera-canal skill): frame 0 = poster (no flash); whip only when place/time jumps, always +1 = forward in story;
// punch on cuts inside the fast hook; hard cut into the held shot; flash+shake only on the two reveals; white = time jump
const ENTRY: Record<string, Entry> = {
  'Adi': {}, 'Nähen': {punch: true}, 'Waschküche': {whip: 1}, 'Spikes': {whip: 1},
  'Berlin': {punch: true}, 'Stadt': {whip: 1, shake: [1.3, 1.9, 18]}, 'Fluss': {},
  'Augen': {flash: true, shake: [0, 0.45, 16]}, 'Zurück': {whiteOut: true}, 'Baby': {whiteIn: true}, 'Keine Schuhe': {}, 'Keine Fabrik': {},
  'Schatten': {}, 'Großer Bruder': {punch: true}, 'Rudolf': {flash: true, shake: [0, 0.4, 18]}, 'Titel': {},
};
export const Cut: React.FC<{e: Entry; d: number; children: React.ReactNode}> = ({e, d, children}) => {
  const f = useCurrentFrame(), t = f / FPS;
  const punch = e.punch ? 1 + 0.16 * (1 - interpolate(f, [0, 7], [0, 1], {extrapolateRight: 'clamp', easing: EO})) : 1;
  const w = e.whip ? 1 - interpolate(f, [0, 6], [0, 1], {extrapolateRight: 'clamp', easing: EO}) : 0;
  let sx = 0, sy = 0;
  if (e.shake && t >= e.shake[0] && t < e.shake[1]) { const k = 1 - (t - e.shake[0]) / (e.shake[1] - e.shake[0]); sx = Math.sin(f * 2.7) * e.shake[2] * k; sy = Math.cos(f * 3.1) * e.shake[2] * k; }
  const fl = e.flash ? interpolate(f, [0, 5], [0.85, 0], {extrapolateRight: 'clamp'}) : 0;
  const wi = e.whiteIn ? interpolate(f, [0, 8], [1, 0], {extrapolateRight: 'clamp'}) : 0;
  const wo = e.whiteOut ? interpolate(t, [d - 0.3, d], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
  return <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
    <AbsoluteFill style={{transformOrigin: '960px 540px', scale: `${punch}`, translate: `${(e.whip ?? 0) * w * 700 + sx}px ${sy}px`, filter: w > 0.02 ? `blur(${w * 18}px)` : undefined}}>{children}</AbsoluteFill>
    {fl + wi + wo > 0 && <AbsoluteFill style={{background: '#fff', opacity: Math.min(1, fl + wi + wo)}} />}
  </AbsoluteFill>;
};
export const GanchoMix: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {SHOTS_CINE.map(([name, from, C], i) => {
      const to = i + 1 < SHOTS_CINE.length ? SHOTS_CINE[i + 1][1] : TOTAL_CINE;
      return <Sequence key={name} name={name} from={Math.round(from * FPS)} durationInFrames={Math.round(to * FPS) - Math.round(from * FPS)}>
        <Cut e={ENTRY[name]} d={to - from}><C d={to - from} />{name !== 'Titel' && <><TopDark /><Dust n={18} /><Vignette /></>}</Cut>{name !== 'Titel' && <Watermark />}
      </Sequence>;
    })}
  </AbsoluteFill>
);
