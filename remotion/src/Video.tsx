import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import './fonts';
import {Adult, Bubble, INK, SW, Kid, LudwigBust, Pin, Place, Stamp, Tag} from './art';
import {Audience, Bonngasse, Candle, ClockHands, Dust, Concert, Court, Crib, MapDesk, mapPt, Piano, Room, SunsetVienna, Vignette} from './sets';

export const FPS = 30;
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

// ---------- helpers ----------
export const useT = () => useCurrentFrame() / FPS;               // seconds since the shot began
// PopSpeed > 1 makes every pop (names, labels, titles) land faster without moving its start time (v3: 1.8)
export const PopSpeed = React.createContext(1);
export const usePop = (at: number, damping = 11) => {              // 0 -> 1 with a little overshoot, starting `at` seconds into the shot
  const f = useCurrentFrame(); const {fps} = useVideoConfig(); const k = React.useContext(PopSpeed);
  return spring({frame: (f - at * fps) * k, fps, config: {damping, stiffness: 200}});
};
export const useIn = (a: number, b: number, ease = Easing.inOut(Easing.cubic)) => interpolate(useT(), [a, b], [0, 1], {...clamp, easing: ease});

// the camera: a clear push (15-25 %), a sideways drift that alternates shot to shot, and a quick reframe beat mid-shot
export const ShotIdx = React.createContext(0);
export const Cam: React.FC<{dur: number; z: [number, number]; at?: [number, number]; drift?: [number, number]; beat?: boolean; place?: string; children: React.ReactNode}> = ({dur, z, at = [960, 540], drift, beat, place, children}) => {
  const idx = React.useContext(ShotIdx);
  const f = useCurrentFrame();
  const k = useIn(0, dur, Easing.inOut(Easing.sin));
  const dir = idx % 2 ? 1 : -1;
  const d = drift ?? [dir * 70, ((idx % 3) - 1) * 22];
  const hit = (beat ?? dur >= 2.4) ? spring({frame: f - Math.round(dur * 0.55 * FPS), fps: FPS, config: {damping: 16, stiffness: 140}}) : 0;
  const s = (z[0] * 1.04 + Math.min((z[1] - z[0]) * 3, 0.2) * k) * (1 + 0.07 * hit);
  // keep the frame filled: never slide further than the zoom leaves room for
  const lim = (v: number, lo: number, hi: number) => Math.max(-hi, Math.min(lo, v));
  const tx = lim(d[0] * (k - 0.5) * 2, at[0] * (s - 1), (1920 - at[0]) * (s - 1));
  const ty = lim(d[1] * (k - 0.5) * 2, at[1] * (s - 1), (1080 - at[1]) * (s - 1));
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
      <AbsoluteFill style={{transformOrigin: `${at[0]}px ${at[1]}px`, scale: `${s}`, translate: `${tx}px ${ty}px`}}>
        {children}
      </AbsoluteFill>
      {place && <Svg><Place text={place} /></Svg>}
    </AbsoluteFill>
  );
};
// warm desk-lamp light for the paper shots, and a top-down darkening for every shot
export const Lamp: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
    <defs><radialGradient id="lamp" cx="35%" cy="25%" r="80%"><stop offset="0%" stopColor="#ffd58a" stopOpacity={0.28} /><stop offset="60%" stopColor="#ffb560" stopOpacity={0.06} /><stop offset="100%" stopColor="#1a0d05" stopOpacity={0.35} /></radialGradient></defs>
    <rect width={1920} height={1080} fill="url(#lamp)" style={{mixBlendMode: 'soft-light'}} />
    <rect width={1920} height={1080} fill="url(#lamp)" opacity={0.5} />
  </svg>
);
export const TopDark: React.FC = () => (
  <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
    <defs><linearGradient id="topd" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#0b0712" stopOpacity={0.32} /><stop offset={0.35} stopColor="#0b0712" stopOpacity={0} /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#topd)" />
  </svg>
);
export const Svg: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', inset: 0}}>{children}</svg>;
export const Watermark: React.FC = () => (
  <div style={{position: 'absolute', top: 18, width: '100%', textAlign: 'center', fontFamily: 'Oswald', fontWeight: 500, fontSize: 22, color: 'rgba(255,255,255,0.55)', letterSpacing: 1}}>● @deinkanal</div>
);

// ---------- props on paper ----------
export const Polaroid: React.FC<{x: number; y: number; rot: number; scale?: number; caption: string; children: React.ReactNode}> = ({x, y, rot, scale = 1, caption, children}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
    <rect x={-250} y={-260} width={520} height={600} fill="#000" opacity={0.3} transform="translate(14 18)" />
    <rect x={-260} y={-270} width={520} height={600} fill="#fbf9f2" stroke={INK} strokeWidth={5} />
    <svg x={-225} y={-235} width={450} height={420} viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">{children}</svg>
    <rect x={-225} y={-235} width={450} height={420} fill="none" stroke={INK} strokeWidth={4} />
    <text x={0} y={272} textAnchor="middle" fontFamily="Permanent Marker" fontSize={46} fill="#2a2420">{caption}</text>
  </g>
);

export const MarkerCircle: React.FC<{cx: number; cy: number; rx: number; ry: number; k: number; color?: string}> = ({cx, cy, rx, ry, k, color = '#d0262b'}) => {
  const len = 2 * Math.PI * Math.sqrt((rx * rx + ry * ry) / 2) * 1.15;
  const d = `M${cx + rx} ${cy} A${rx} ${ry} 0 1 1 ${cx + rx * 0.95} ${cy - ry * 0.3}`;
  return <path d={d} fill="none" stroke={color} strokeWidth={9} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - k)} />;
};

// ---------- the shots ----------
const S01: React.FC = () => {
  const t = useT();
  return <Cam dur={2} z={[1.0, 1.06]} at={[960, 640]}><Svg><SunsetVienna /><g transform="translate(960 1060) scale(1.3)"><LudwigBust face={{closed: t > 1.2 && t < 1.32}} /></g></Svg></Cam>;
};
const S02: React.FC = () => {
  const k = useIn(0.1, 0.6); const p = usePop(0.3);
  return <Cam dur={1.1} z={[1.45, 1.52]} at={[820, 640]}><Svg><SunsetVienna /><g transform="translate(960 1060) scale(1.3)"><LudwigBust face={{brow: 'sad', mouth: 'frown'}} /></g>
    <MarkerCircle cx={808} cy={670} rx={62} ry={88} k={k} />
    <Stamp text="TAUB" x={1150} y={520} scale={p > 0.01 ? 2.2 - 1.2 * p : 0} rot={-10} /></Svg></Cam>;
};

const Route: React.FC<{k: number}> = ({k}) => {
  const [bx, by] = mapPt(300, 395), [wx, wy] = mapPt(1360, 640);
  const d = `M${bx} ${by} Q${(bx + wx) / 2} ${by - 260} ${wx} ${wy}`;
  return <>
    <path d={d} fill="none" stroke="#d0262b" strokeWidth={10} strokeDasharray="34 18" strokeLinecap="round" pathLength={1000}
      style={{strokeDasharray: `${1000 * k} 1000`}} />
    <path d={d} fill="none" stroke="#e9dcb8" strokeWidth={12} strokeDasharray="14 38" pathLength={1000} opacity={0.9} style={{strokeDasharray: k > 0 ? '14 38' : '0 1000'}} />
  </>;
};
const S03: React.FC = () => {
  const k = useIn(0.2, 1.7);
  const [bx, by] = mapPt(300, 395), [wx, wy] = mapPt(1360, 640);
  return <Cam dur={1.9} z={[1.0, 1.05]}><Svg><MapDesk /><Route k={k} /><Pin x={bx} y={by} />{k > 0.98 && <Pin x={wx} y={wy} />}</Svg></Cam>;
};
const S04: React.FC = () => {
  const t = useT(); const p = usePop(0.6);
  const [bx, by] = mapPt(300, 395), [wx, wy] = mapPt(1360, 640);
  return <Cam dur={1.92} z={[1.45, 1.55]} at={[wx, wy]}><Svg><MapDesk /><Route k={1} /><Pin x={bx} y={by} /><Pin x={wx} y={wy} />
    {[0, 1, 2, 3, 4].map((i) => {
      const a = i * 1.3 + 0.4, r = 120 + t * 60, pp = Math.min(1, Math.max(0, (t - i * 0.12) * 4));
      return <text key={i} x={wx + Math.cos(a) * r} y={wy - 20 + Math.sin(a) * r * 0.6 - t * 30} fontSize={70 * pp} fill={INK} opacity={pp}>♪</text>;
    })}
    <Stamp text="WELTBERÜHMT" x={wx - 330} y={wy - 190} scale={p > 0.01 ? 1.9 - 1.1 * p : 0} rot={-7} size={52} /></Svg></Cam>;
};

const BabyPhoto: React.FC = () => <svg viewBox="560 380 800 700" preserveAspectRatio="xMidYMid slice"><Room /><Crib x={960} y={930} /><g transform="translate(960 760) scale(1.15)"><Kid age="baby" face={{mouth: 'o'}} /></g><Crib x={960} y={930} front /></svg>;
const S05: React.FC = () => {
  const p = usePop(0.05, 13);
  return <Cam dur={2.03} z={[1.0, 1.05]} at={[960, 500]}><Svg><MapDesk /><Route k={1} />
    <Polaroid x={960} y={-400 + 900 * p} rot={-6 + 4 * p} caption="Bonn, 1770"><BabyPhoto /></Polaroid>
    {p > 0.9 && <Pin x={960 - 40} y={500 - 262} />}</Svg></Cam>;
};
const S06: React.FC = () => {
  const k = useIn(0.4, 1.2);
  return <Cam dur={1.95} z={[1.6, 1.7]} at={[960, 560]}><Svg><MapDesk /><Route k={1} />
    <Polaroid x={960} y={500} rot={-2} caption="Bonn, 1770"><BabyPhoto /></Polaroid><Pin x={920} y={238} />
    <g transform="rotate(-2 960 500)"><MarkerCircle cx={960} cy={300} rx={130} ry={110} k={k} /></g></Svg></Cam>;
};

// the book: an open book on the desk; page 1 writes the title in, then the page turns to the prologue
const Book: React.FC<{page: 1 | 2; k: number; turn?: number}> = ({page, k, turn = 0}) => (
  <g>
    <rect width={1920} height={1080} fill="#25160f" />
    <g transform="translate(960 560)">
      <path d="M-760 -400 Q-380 -440 0 -390 Q380 -440 760 -400 L760 420 Q380 380 0 430 Q-380 380 -760 420Z" fill="#5a2a22" stroke={INK} strokeWidth={SW} transform="scale(1.03)" />
      <path d="M-740 -390 Q-370 -430 0 -380 L0 410 Q-370 370 -740 400Z" fill="#f2e9d4" stroke={INK} strokeWidth={4} />
      <path d="M740 -390 Q370 -430 0 -380 L0 410 Q370 370 740 400Z" fill="#f4ecd9" stroke={INK} strokeWidth={4} />
      <line x1={0} y1={-380} x2={0} y2={410} stroke="#c8b998" strokeWidth={10} />
      {page === 1 ? (
        <>
          {Array.from({length: 11}, (_, i) => <line key={i} x1={-640} x2={-100} y1={-260 + i * 55} y2={-260 + i * 55} stroke="#d4c6a5" strokeWidth={3} />)}
          <g transform="translate(-370 0)"><circle r={90} fill="#a3262c" stroke={INK} strokeWidth={5} /><text y={30} textAnchor="middle" fontFamily="Pirata One" fontSize={100} fill="#f4ecd9">B</text>
            <text y={160} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={34} fill="#4a3a2a">aus dem Archiv von</text>
            <text y={210} textAnchor="middle" fontFamily="Lora" fontWeight={700} fontSize={40} fill="#2a2420">@deinkanal</text></g>
          <text x={370} y={-120} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={46} fill="#4a3a2a" opacity={Math.min(1, k * 3)}>Das Leben von</text>
          <text x={370} y={10} textAnchor="middle" fontFamily="Pirata One" fontSize={92} fill="#2a2420"
            style={{clipPath: `inset(0 ${100 - 100 * Math.min(1, Math.max(0, k * 1.4 - 0.2))}% 0 0)`}}>Ludwig</text>
          <text x={370} y={110} textAnchor="middle" fontFamily="Pirata One" fontSize={92} fill="#2a2420"
            style={{clipPath: `inset(0 ${100 - 100 * Math.min(1, Math.max(0, k * 1.4 - 0.4))}% 0 0)`}}>van Beethoven</text>
          <line x1={170} x2={170 + 400 * Math.max(0, k - 0.6) / 0.4} y1={170} y2={170} stroke="#a3262c" strokeWidth={6} />
        </>
      ) : (
        <>
          <text x={-370} y={-200} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={40} fill="#4a3a2a">Das Leben von Ludwig van Beethoven</text>
          <text x={-370} y={-80} textAnchor="middle" fontFamily="Oswald" fontWeight={600} fontSize={44} letterSpacing={8} fill="#7a6a52">PROLOG</text>
          <text x={-370} y={60} textAnchor="middle" fontFamily="Pirata One" fontSize={130} fill="#2a2420">Bonn</text>
          <text x={-370} y={190} textAnchor="middle" fontFamily="Permanent Marker" fontSize={54} fill="#a3262c" opacity={k}>du, 0 Jahre</text>
          <line x1={-560} x2={-560 + 380 * k} y1={215} y2={215} stroke="#a3262c" strokeWidth={6} />
          <svg x={90} y={-300} width={560} height={420} viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice"><BabyPhoto /></svg>
          <rect x={90} y={-300} width={560} height={420} fill="none" stroke={INK} strokeWidth={5} />
          <text x={370} y={200} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={36} fill="#4a3a2a">die Bonngasse</text>
        </>
      )}
      {turn > 0 && turn < 1 && (
        <path d={`M0 -380 Q${740 * Math.cos(turn * Math.PI) * 0.5} ${-430} ${740 * Math.cos(turn * Math.PI)} -390 L${740 * Math.cos(turn * Math.PI)} 400 Q${370 * Math.cos(turn * Math.PI)} 370 0 410Z`}
          fill="#efe5cc" stroke={INK} strokeWidth={4} />
      )}
    </g>
  </g>
);
const S07: React.FC = () => <Cam dur={2.1} z={[0.97, 1.0]} drift={[0, 0]}><Svg><Book page={1} k={useIn(0.05, 1.9)} /></Svg></Cam>;
const S08: React.FC = () => {
  const turn = useIn(0, 0.45); const k = useIn(0.7, 1.5);
  return <Cam dur={2.0} z={[1.04, 1.1]} at={[600, 560]}><Svg>{turn < 0.5 ? <Book page={1} k={1} turn={turn} /> : <Book page={2} k={k} turn={turn} />}</Svg></Cam>;
};

const RoomBaby: React.FC<{face?: object; mom?: boolean; momFace?: object; tags?: {du?: number; mama?: number}}> = ({face = {}, mom, momFace = {}, tags = {}}) => (
  <>
    <Room /><Crib x={960} y={930} /><g transform="translate(960 760) scale(1.15)"><Kid age="baby" face={face} /></g><Crib x={960} y={930} front />
    {mom && <g transform="translate(560 1000) scale(1.05)"><Adult who="mother" face={momFace} /></g>}
    {tags.du !== undefined && tags.du > 0.01 && <Tag text="DU" x={960} y={440} scale={tags.du} />}
    {tags.mama !== undefined && tags.mama > 0.01 && <Tag text="MAMA" x={560} y={400} scale={tags.mama} />}
  </>
);
const S09: React.FC = () => <Cam place="BONN · 1770" dur={2.2} z={[1.0, 1.05]} at={[960, 700]}><Svg><RoomBaby tags={{du: usePop(0.6)}} /></Svg></Cam>;
const S10: React.FC = () => {
  const t = useT();
  return <Cam dur={2.2} z={[1.7, 1.78]} at={[960, 600]}><Svg><RoomBaby face={{mouth: t < 1.0 ? 'o' : 'smile', closed: t > 1.0 && t < 1.12, look: t > 1.4 ? 6 : 0}} /></Svg></Cam>;
};
const S11: React.FC = () => {
  const p = usePop(0.4);
  return <Cam place="BONN · 1770" dur={2.7} z={[1.0, 1.07]} at={[970, 600]}><Svg><Bonngasse />{p > 0.01 && <g transform={`translate(980 960) scale(${p})`}>
    <rect x={-170} y={-36} width={340} height={64} rx={10} fill="#fbfaf6" stroke={INK} strokeWidth={4} />
    <text y={14} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={38} fill={INK}>BONNGASSE 20</text></g>}
    </Svg></Cam>;
};
const S12: React.FC = () => <Cam place="BONN · 1770" dur={2.1} z={[1.0, 1.05]} at={[760, 700]}><Svg><RoomBaby mom momFace={{mouth: 'smile'}} tags={{mama: usePop(0.5)}} /></Svg></Cam>;
const S13: React.FC = () => {
  const t = useT();
  return <Cam dur={2.2} z={[1.45, 1.52]} at={[760, 620]}><Svg><RoomBaby mom momFace={{mouth: 'smile', closed: t > 0.5}} face={{mouth: 'smile'}} tags={{mama: usePop(0.2), du: usePop(0.7)}} /></Svg></Cam>;
};
const S14: React.FC = () => {
  const t = useT(); const tag = usePop(0.5);
  return <Cam place="KURFÜRSTLICHER HOF · BONN" dur={1.6} z={[1.0, 1.05]} at={[960, 700]}><Svg><Court /><g transform="translate(960 1000) scale(1.1)"><Adult who="father" pose="sing" face={{mouth: Math.sin(t * 6) > 0 ? 'sing' : 'open', brow: 'up'}} /></g>
    {tag > 0.01 && <Tag text="PAPA" x={960} y={330} scale={tag} />}
    </Svg></Cam>;
};
const S14b: React.FC = () => {
  const t = useT() + 1.6; const tag = usePop(0.4);
  return <Cam dur={1.6} z={[1.7, 1.78]} at={[1040, 440]}><Svg><Court /><g transform="translate(960 1000) scale(1.1)"><Adult who="father" pose="sing" face={{mouth: Math.sin(t * 6) > 0 ? 'sing' : 'open', brow: 'up'}} /></g>
    {[0, 1, 2].map((i) => { const q = ((t * 0.8 + i / 3) % 1); return <text key={i} x={1080 + q * 160} y={420 - q * 200} fontSize={60} fill={INK} opacity={1 - q}>♪</text>; })}
    {tag > 0.01 && <Tag text="HOFSÄNGER" x={1240} y={300} scale={tag * 0.7} />}</Svg></Cam>;
};
const S15: React.FC = () => {
  const t = useT();
  return <Cam dur={1.4} z={[1.1, 1.16]} at={[960, 560]}><Svg><Room dim /><g transform={`translate(960 1020) rotate(${Math.sin(t * 3) * 3}) scale(1.1)`}><Adult who="father" pose="bottle" face={{mouth: 'grin', closed: true}} /></g><Tag text="PAPA" x={960} y={360} /></Svg></Cam>;
};
const S16: React.FC = () => {
  const p = usePop(0.25);
  return <Cam dur={2.3} z={[2.0, 2.1]} at={[960, 520]}><Svg><Room dim /><g transform="translate(960 1020) scale(1.1)"><Adult who="father" face={{mouth: 'flat', brow: 'angry', look: 4}} /></g>
    {p > 0.01 && <Bubble text="ICH HAB EINEN PLAN." x={1220} y={330} w={460} tail={[-150, 120]} scale={p * 0.55} />}</Svg></Cam>;
};

// a newspaper clipping about the child prodigy Mozart, then your photo next to it
const Clipping: React.FC<{slide: number; k: number}> = ({slide, k}) => (
  <>
    <rect width={1920} height={1080} fill="#2a1a12" />
    <g transform="translate(560 540) rotate(-3)">
      <rect x={-380} y={-440} width={760} height={880} fill="#ece3cc" stroke={INK} strokeWidth={SW} />
      <text x={0} y={-350} textAnchor="middle" fontFamily="Pirata One" fontSize={70} fill="#2a2420">Wiener Zeitung</text>
      <line x1={-340} x2={340} y1={-320} y2={-320} stroke="#2a2420" strokeWidth={4} />
      <text x={0} y={-250} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={58} fill="#2a2420">DAS WUNDERKIND</text>
      <text x={0} y={-195} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={34} fill="#2a2420">der junge Mozart spielt vor dem Kaiser</text>
      <rect x={-300} y={-160} width={260} height={320} fill="#cbbf9f" stroke={INK} strokeWidth={4} />
      <g transform="translate(-170 150) scale(0.62)"><Kid age="kid" face={{mouth: 'smile'}} outfit="#b0353a" /></g>
      <path d="M-262 -30 q92 -110 184 0 q-20 -60 -92 -64 q-72 4 -92 64z" fill="#f1efe9" stroke={INK} strokeWidth={4} />
      {Array.from({length: 9}, (_, i) => <line key={i} x1={0} x2={320} y1={-140 + i * 36} y2={-140 + i * 36} stroke="#8c826d" strokeWidth={8} />)}
      {Array.from({length: 6}, (_, i) => <line key={i} x1={-320} x2={320} y1={210 + i * 36} y2={210 + i * 36} stroke="#8c826d" strokeWidth={8} />)}
    </g>
    {slide > 0 && <Polaroid x={2400 - 1000 * slide} y={520} rot={6 - 2 * slide} scale={1.15} caption="du">
      <Room /><g transform="translate(960 1180) scale(2.3)"><Kid age="kid" face={{mouth: 'flat', brow: 'up'}} /></g></Polaroid>}
    {slide >= 1 && <>
      <path d={`M${1000} 620 Q${1150} ${760} ${1260} 700`} fill="none" stroke="#d0262b" strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
      <text x={1060} y={800} fontFamily="Permanent Marker" fontSize={84} fill="#d0262b" opacity={k}>DU?</text>
    </>}
  </>
);
const S17: React.FC = () => <Cam dur={1.8} z={[1.0, 1.05]} at={[560, 540]}><Svg><Clipping slide={0} k={0} /></Svg></Cam>;
const S18: React.FC = () => <Cam dur={1.9} z={[1.0, 1.04]} at={[1100, 540]}><Svg><Clipping slide={usePop(0.05, 14)} k={useIn(0.7, 1.3)} /></Svg></Cam>;

const S19: React.FC = () => {
  const t = useT(); const m = t * 600;
  return <Cam place="BONN · 1776" dur={2.7} z={[1.0, 1.05]} at={[960, 700]}><Svg><Room /><ClockHands h={(m / 60) % 12 + 2} m={m % 60} />
    <g transform="translate(960 860) scale(0.95)"><Kid age="kid" arms="keys" face={{mouth: 'flat', brow: 'calm', look: Math.sin(t * 4) * 3}} /></g><Piano x={960} y={1020} s={1.1} />
    <Tag text="DU" x={960} y={490} /></Svg></Cam>;
};
const NightRoom: React.FC<{t: number; father?: boolean}> = ({t, father = true}) => (
  <>
    <Room night /><ClockHands h={2} m={t * 2} />
    <rect width={1920} height={1080} fill="#0a0f24" opacity={0.25} />
    {father && <g transform="translate(250 1000) scale(1.05)"><Adult who="father" face={{mouth: 'frown', brow: 'angry'}} /></g>}
    <g transform="translate(1050 860) scale(0.95)"><Kid age="kid" night arms="keys" face={{mouth: t > 2.2 && t < 3.2 ? 'yawn' : 'frown', brow: 'sad', closed: t > 2.2 && t < 3.2}} /></g>
    <Piano x={1050} y={1020} s={1.1} />
    <rect x={1362} y={776} width={16} height={60} fill="#f7f1df" stroke={INK} strokeWidth={3} />
    <Candle x={1370} y={760} />
  </>
);
const S20: React.FC = () => {
  const t = useT(); const bub = usePop(0.5);
  return <Cam place="2 UHR NACHTS" dur={1.9} z={[1.0, 1.05]} at={[700, 640]}><Svg><NightRoom t={t} />
    {bub > 0.01 && <Bubble text="ÜBEN!" x={420} y={330} w={260} tail={[-60, 120]} scale={bub * 0.8} />}
    </Svg></Cam>;
};
const S20b: React.FC = () => {
  const t = useT() + 1.9;
  return <Cam dur={1.8} z={[1.5, 1.58]} at={[1150, 620]}><Svg><NightRoom t={t} /></Svg></Cam>;
};
const S21: React.FC = () => {
  const t = useT();
  return <Cam dur={1.8} z={[2.1, 2.2]} at={[1050, 640]}><Svg><Room night /><rect width={1920} height={1080} fill="#0a0f24" opacity={0.25} /><g transform="translate(1050 860) scale(0.95)"><Kid age="kid" night arms="keys" face={{mouth: 'flat', brow: 'sad', closed: t > 0.4}} /></g>
    <Piano x={1050} y={1020} s={1.1} />
    <rect x={1362} y={776} width={16} height={60} fill="#f7f1df" stroke={INK} strokeWidth={3} /><Candle x={1370} y={760} /></Svg></Cam>;
};

// the concert poster (the real one said the boy was six)
const Poster: React.FC<{k: number}> = ({k}) => (
  <>
    <rect width={1920} height={1080} fill="#2a1a12" />
    <g transform="translate(960 540) rotate(1.5)">
      <rect x={-460} y={-500} width={920} height={1000} fill="#eadfc2" stroke={INK} strokeWidth={SW} />
      <text x={0} y={-390} textAnchor="middle" fontFamily="Pirata One" fontSize={100} fill="#2a2420">Avertissement</text>
      <text x={0} y={-310} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={40} fill="#2a2420">Köln, den 26. März 1778</text>
      <line x1={-380} x2={380} y1={-280} y2={-280} stroke="#2a2420" strokeWidth={4} />
      {Array.from({length: 4}, (_, i) => <line key={i} x1={-380} x2={380} y1={-220 + i * 42} y2={-220 + i * 42} stroke="#8c826d" strokeWidth={9} />)}
      <text x={0} y={-10} textAnchor="middle" fontFamily="Lora" fontWeight={700} fontSize={50} fill="#2a2420">… sein Söhnchen von</text>
      <text x={0} y={90} textAnchor="middle" fontFamily="Lora" fontWeight={700} fontSize={110} fill="#2a2420">6 Jahren</text>
      {Array.from({length: 5}, (_, i) => <line key={i} x1={-380} x2={380} y1={170 + i * 42} y2={170 + i * 42} stroke="#8c826d" strokeWidth={9} />)}
      {k > 0 && <>
        <ellipse cx={-140} cy={55} rx={90} ry={80} fill="none" stroke="#d0262b" strokeWidth={9} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, k * 2)} />
        <line x1={-200} y1={100} x2={-80} y2={10} stroke="#d0262b" strokeWidth={10} strokeLinecap="round" opacity={k > 0.5 ? 1 : 0} />
        <text x={-400} y={-70} fontFamily="Permanent Marker" fontSize={120} fill="#d0262b" opacity={Math.max(0, k * 2 - 1)} transform="rotate(-8 -400 -70)">7!</text>
      </>}
    </g>
  </>
);
const S22: React.FC = () => <Cam place="KÖLN · 1778" dur={1.7} z={[1.0, 1.05]} at={[960, 300]}><Svg><Poster k={0} /></Svg></Cam>;
const S22b: React.FC = () => <Cam dur={1.7} z={[1.35, 1.42]} at={[960, 560]} drift={[0, -60]}><Svg><Poster k={0} /></Svg></Cam>;
const S23: React.FC = () => <Cam dur={1.6} z={[1.5, 1.56]} at={[880, 600]} beat={false}><Svg><Poster k={useIn(0.3, 1.3) * 0.55} /></Svg></Cam>;
const S23b: React.FC = () => <Cam dur={1.7} z={[1.6, 1.68]} at={[700, 520]}><Svg><Poster k={0.55 + useIn(0.1, 0.9) * 0.45} /></Svg></Cam>;

const S24: React.FC = () => {
  const t = useT();
  return <Cam place="KÖLN · 1778" dur={2.5} z={[1.0, 1.05]} at={[960, 700]}><Svg><Concert /><g transform="translate(960 790) scale(0.8)"><Kid age="kid" arms="keys" outfit="#2f4a7a" face={{mouth: 'smile', look: Math.sin(t * 5) * 3}} /></g><Piano x={960} y={900} s={0.9} />
    <Audience t={t} /></Svg></Cam>;
};
const S25: React.FC = () => {
  const t = useT();
  return <Cam dur={1.4} z={[1.9, 1.98]} at={[960, 560]}><Svg><Concert /><g transform="translate(960 790) scale(0.8)"><Kid age="kid" arms="keys" outfit="#2f4a7a" face={{mouth: 'grin', brow: 'up', closed: t > 0.6 && t < 0.72}} /></g><Piano x={960} y={900} s={0.9} />
    <Tag text="DU, 7 JAHRE" x={960} y={470} size={26} /></Svg></Cam>;
};

const ChapterCard: React.FC = () => {
  const a = useIn(0.3, 1.2), b = useIn(0.9, 1.8), out = useIn(3.6, 4.05);
  return (
    <AbsoluteFill style={{background: '#0c0b0e', alignItems: 'center', justifyContent: 'center', opacity: 1 - out}}>
      <div style={{opacity: a, fontSize: 60, color: '#c9a24a', marginBottom: 10}}>★</div>
      <div style={{opacity: a, fontFamily: 'Oswald', fontWeight: 500, letterSpacing: 10, fontSize: 30, color: '#b8ab8e'}}>KAPITEL I</div>
      <div style={{opacity: b, translate: `0px ${(1 - b) * 14}px`, fontFamily: 'Pirata One', fontSize: 110, color: '#f1e8d4', marginTop: 6}}>Das Wunderkind</div>
      <div style={{opacity: b * 0.7, fontFamily: 'Oswald', fontSize: 24, color: '#b8ab8e', marginTop: 14}}>● @deinkanal</div>
    </AbsoluteFill>
  );
};

// ---------- the timeline (seconds), lined up with the narration ----------
const PAPER = new Set(['Karte · Route', 'Karte · Wien', 'Polaroid', 'Polaroid · nah', 'Buch · Titel', 'Buch · Prolog', 'Zeitung · Mozart', 'Zeitung · Du?', 'Plakat', 'Plakat · Zeilen', 'Plakat · 6', 'Plakat · 7!']);
const SHOTS: [string, number, React.FC, boolean?][] = [
  ['Hook · Porträt', 0, S01], ['Hook · taub', 2.0, S02], ['Karte · Route', 3.1, S03], ['Karte · Wien', 5.0, S04],
  ['Polaroid', 6.92, S05], ['Polaroid · nah', 8.95, S06], ['Buch · Titel', 10.9, S07], ['Buch · Prolog', 13.0, S08],
  ['Zimmer · Baby', 15.0, S09], ['Baby · nah', 17.2, S10], ['Bonngasse', 19.4, S11], ['Mama', 22.1, S12], ['Mama · nah', 24.2, S13],
  ['Hof · Papa singt', 26.4, S14], ['Hof · nah', 28.0, S14b], ['Papa · Flasche', 29.6, S15], ['Papa · Plan', 31.0, S16], ['Zeitung · Mozart', 33.3, S17],
  ['Zeitung · Du?', 35.1, S18], ['Klavier · Tag', 37.0, S19], ['Klavier · Nacht', 39.7, S20], ['Klavier · Nacht nah', 41.6, S20b], ['Klavier · müde', 43.4, S21],
  ['Plakat', 45.2, S22], ['Plakat · Zeilen', 46.9, S22b], ['Plakat · 6', 48.6, S23], ['Plakat · 7!', 50.2, S23b], ['Konzert', 51.9, S24], ['Konzert · nah', 54.4, S25], ['Kapitel I', 55.8, ChapterCard, true],
];
export const TOTAL = 59.85;

export const BornAs: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {SHOTS.map(([name, from, C, card], i) => {
      const to = i + 1 < SHOTS.length ? SHOTS[i + 1][1] : TOTAL;
      return (
        <Sequence key={name} name={name} from={Math.round(from * FPS)} durationInFrames={Math.round(to * FPS) - Math.round(from * FPS)}>
          <ShotIdx.Provider value={i}><C /></ShotIdx.Provider>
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
