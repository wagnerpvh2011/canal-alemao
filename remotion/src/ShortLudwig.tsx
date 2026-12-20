// Short vertical "Ludwig II." (central de produção 2026-12-20-ludwig-ii). 1080x1920, sem nome/@/marca d'água do canal.
// Cortes ~0,15 s antes de cada frase (timing em producao/2026-12-20-ludwig-ii/tts/timing.json). Regras: skill camera-canal.
import React from 'react';
import {AbsoluteFill, Easing, interpolate, random, Sequence, useCurrentFrame} from 'remotion';
import './fonts';
import {INK, Stamp} from './art';
import {Figure} from './fx2';
import {FPS, useIn, usePop, useT} from './Video';

type P = {d: number};
type Pt = [number, number];
const W = 1080, H = 1920;
const EO = Easing.out(Easing.cubic), EIO = Easing.inOut(Easing.cubic);
const PAPER = '#e9dcc0', RED = '#c8262c', BLUE = '#2c3e5c', SEPIA = '#6b5536', GOLD = '#c9a43a', SKIN = '#ecc39e';
const cl = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const V: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>{children}</svg>;

// movimento selado (zoom z0->z1, centro c0->c1 entre t0 e t1), nunca mostra fora do mundo 1080x1920
const Move: React.FC<{z: Pt; c?: [Pt, Pt]; t: Pt; ease?: (x: number) => number; children: React.ReactNode}> = ({z, c = [[540, 960], [540, 960]], t, ease = EIO, children}) => {
  const f = useCurrentFrame() / FPS;
  const k = interpolate(f, t, [0, 1], {...cl, easing: ease});
  const s = z[0] + (z[1] - z[0]) * k, hw = 540 / s, hh = 960 / s;
  const cx = Math.min(W - hw, Math.max(hw, c[0][0] + (c[1][0] - c[0][0]) * k));
  const cy = Math.min(H - hh, Math.max(hh, c[0][1] + (c[1][1] - c[0][1]) * k));
  return <AbsoluteFill style={{overflow: 'hidden'}}><AbsoluteFill style={{transformOrigin: '0 0', transform: `translate(${540 - cx * s}px, ${960 - cy * s}px) scale(${s})`}}>{children}</AbsoluteFill></AbsoluteFill>;
};

type Entry = {punch?: boolean; whip?: -1 | 1; flash?: boolean; shake?: [number, number, number]};
const Cut: React.FC<{e: Entry; children: React.ReactNode}> = ({e, children}) => {
  const f = useCurrentFrame(), t = f / FPS;
  const punch = e.punch ? 1 + 0.16 * (1 - interpolate(f, [0, 7], [0, 1], {extrapolateRight: 'clamp', easing: EO})) : 1;
  const w = e.whip ? 1 - interpolate(f, [0, 6], [0, 1], {extrapolateRight: 'clamp', easing: EO}) : 0;
  let sx = 0, sy = 0;
  if (e.shake && t >= e.shake[0] && t < e.shake[1]) { const k = 1 - (t - e.shake[0]) / (e.shake[1] - e.shake[0]); sx = Math.sin(f * 2.7) * e.shake[2] * k; sy = Math.cos(f * 3.1) * e.shake[2] * k; }
  const fl = e.flash ? interpolate(f, [0, 5], [0.85, 0], {extrapolateRight: 'clamp'}) : 0;
  return <AbsoluteFill style={{overflow: 'hidden', background: '#000'}}>
    <AbsoluteFill style={{transformOrigin: '540px 960px', scale: `${punch}`, translate: `${(e.whip ?? 0) * w * 600 + sx}px ${sy}px`, filter: w > 0.02 ? `blur(${w * 18}px)` : undefined}}>{children}</AbsoluteFill>
    {fl > 0 && <AbsoluteFill style={{background: '#fff', opacity: fl}} />}
  </AbsoluteFill>;
};

// ---------- peças de texto ----------
const Label: React.FC<{text: string; x: number; y: number; tx: number; ty: number; at?: number; rot?: number; size?: number}> = ({text, x, y, tx, ty, at = 0, rot = -3, size = 52}) => {
  const p = usePop(at, 10), a = useIn(at + 0.1, at + 0.4);
  if (p < 0.01) return null;
  const w = text.length * size * 0.6 + 56, mx = (x + tx) / 2 + (ty - y) * 0.2, my = (y + ty) / 2 - (tx - x) * 0.2;
  const ang = Math.atan2(ty - my, tx - mx);
  return <g>
    <path d={`M${x} ${y + (ty > y ? 50 : -50)} Q${mx} ${my} ${tx} ${ty}`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - a} style={{filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.6))'}} />
    {a > 0.95 && <path d={`M${tx} ${ty} l${-28 * Math.cos(ang - 0.5)} ${-28 * Math.sin(ang - 0.5)} M${tx} ${ty} l${-28 * Math.cos(ang + 0.5)} ${-28 * Math.sin(ang + 0.5)}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" />}
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${p})`}>
      <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.6} rx={10} fill="#fbf7ec" stroke={INK} strokeWidth={6} />
      <text y={size * 0.33} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={size} fill={INK} letterSpacing={2}>{text}</text>
    </g>
  </g>;
};
// lugar/data no alto (vertical: centralizado, abaixo da área de interface do Shorts)
const Place: React.FC<{text: string; at?: number}> = ({text, at = 0.05}) => {
  const o = useIn(at, at + 0.15); const size = 38, w = text.length * size * 0.62 + 60;
  return <g opacity={o} transform={`translate(${540 - w / 2} 200)`}>
    <rect width={w} height={size * 1.7} rx={8} fill="#1d1b20" stroke="#f3efe6" strokeWidth={3} opacity={0.92} />
    <text x={w / 2} y={size * 1.2} textAnchor="middle" fontFamily="Oswald" fontWeight={600} fontSize={size} letterSpacing={3} fill="#f3efe6">{text}</text>
  </g>;
};
const Big: React.FC<{text: string; y: number; at?: number; size?: number; color?: string; font?: string}> = ({text, y, at = 0, size = 110, color = '#f6efe0', font = 'Oswald'}) => {
  const p = usePop(at, 10); if (p < 0.01) return null;
  return <g transform={`translate(540 ${y}) scale(${p})`}><text textAnchor="middle" fontFamily={font} fontWeight={700} fontStyle={font === 'Lora' ? 'italic' : 'normal'} fontSize={size} fill={color} stroke={INK} strokeWidth={size / 13} paintOrder="stroke">{text}</text></g>;
};
const Grain: React.FC = () => <V><defs><filter id="lgrain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={4} /><feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.22  0 0 0 0 0.12  0 0 0 0.12 0" /></filter>
  <radialGradient id="lvig" cx="50%" cy="50%" r="75%"><stop offset="0.55" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.55} /></radialGradient></defs>
  <rect width={W} height={H} filter="url(#lgrain)" /><rect width={W} height={H} fill="url(#lvig)" /></V>;

// ---------- cenários ----------
// castelo de conto de fadas original (torres finas, telhados cônicos)
const Castle: React.FC<{c?: string; lit?: number}> = ({c = '#ece6d6', lit = 0}) => <g fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round">
  <rect x={-150} y={-60} width={250} height={140} />
  <rect x={-40} y={-200} width={70} height={190} />
  <rect x={70} y={-120} width={56} height={200} />
  <rect x={-200} y={-90} width={60} height={170} />
  <rect x={-110} y={-130} width={42} height={80} />
  <rect x={130} y={-20} width={90} height={100} />
  <g fill="#4a5a70">{[[-52, -200, -5, -330, 42], [60, -120, 98, -220, 136], [-212, -90, -170, -190, -128], [-118, -130, -89, -200, -60], [120, -20, 175, -80, 230]].map(([a, y, b, t, d], i) => <path key={i} d={`M${a} ${y} L${b} ${t} L${d} ${y}Z`} />)}</g>
  {[[-120, -20], [-60, -20], [0, -20], [50, -20], [-15, -150], [88, -80], [-180, -50]].map(([x, y], i) => <rect key={i} x={x} y={y} width={14} height={30} fill={lit ? `rgba(255,200,110,${lit})` : BLUE} stroke="none" />)}
</g>;
const Mountains: React.FC<{c?: string; c2?: string}> = ({c = '#5d6b73', c2 = '#3f4a3c'}) => <g>
  <path d="M0 1000 L180 700 L330 860 L520 560 L720 820 L880 650 L1080 900 L1080 1920 L0 1920Z" fill={c} />
  <path d="M0 1180 Q260 1060 480 1110 Q700 1040 1080 1140 L1080 1920 L0 1920Z" fill={c2} />
</g>;
const Mist: React.FC<{y: number; o?: number}> = ({y, o = 0.5}) => { const t = useT();
  return <g opacity={o}>{[0, 1, 2].map((i) => <ellipse key={i} cx={540 + Math.sin(t * 0.4 + i * 2) * 60 + (i - 1) * 260} cy={y + i * 40} rx={520} ry={70} fill="#eee8da" />)}</g>; };
const Sky: React.FC<{a: string; b: string}> = ({a, b}) => { const id = ('sk' + a + b).replace(/#/g, '');
  return <><defs><linearGradient id={id} x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor={a} /><stop offset={1} stopColor={b} /></linearGradient></defs><rect width={W} height={H} fill={`url(#${id})`} /></>; };
const Snow: React.FC<{n?: number; sp?: number}> = ({n = 70, sp = 120}) => { const t = useT();
  return <g fill="#fff">{Array.from({length: n}, (_, i) => { const x = random('sx' + i) * W, y = ((random('sy' + i) * H + t * sp * (0.6 + random('sv' + i))) % H); return <circle key={i} cx={x + Math.sin(t + i) * 12} cy={y} r={3 + random('sr' + i) * 5} opacity={0.8} />; })}</g>; };
const Rain: React.FC = () => { const t = useT();
  return <g stroke="#b9c7d8" strokeWidth={3} opacity={0.45}>{Array.from({length: 60}, (_, i) => { const x = random('rx' + i) * (W + 200), y = (random('ry' + i) * H + t * 1400) % H; return <path key={i} d={`M${x} ${y} l-18 60`} />; })}</g>; };
const Ripples: React.FC<{y0: number; n?: number}> = ({y0, n = 6}) => { const t = useT();
  return <g fill="none" stroke="#9fb0bf" strokeWidth={4} opacity={0.4}>{Array.from({length: n}, (_, i) => <path key={i} d={`M${-100 + ((i * 170 + t * 40) % 1200)} ${y0 + i * 60} q70 -12 140 0 t140 0`} />)}</g>; };

// coroa
const Crown: React.FC = () => <g>
  <path d="M-90 30 L-90 -40 L-50 0 L0 -60 L50 0 L90 -40 L90 30Z" fill={GOLD} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <rect x={-95} y={26} width={190} height={26} rx={6} fill="#b08a2a" stroke={INK} strokeWidth={6} />
  {[-50, 0, 50].map((x) => <circle key={x} cx={x} cy={39} r={8} fill={RED} />)}
</g>;

// Ludwig II. (personagem original): alto, cabelo escuro ondulado, uniforme azul com dragonas douradas. Origem = meio dos ombros.
const Ludwig: React.FC<{cloak?: boolean; look?: number; eyes?: 'open' | 'dream'; crown?: number}> = ({cloak, look = 0, eyes = 'open', crown = -1}) => {
  const hy = -250, hr = 120;
  return <g strokeLinejoin="round" stroke={INK} strokeWidth={6}>
    {cloak && <path d="M-330 420 Q-340 40 -150 -40 L150 -40 Q340 40 330 420Z" fill="#8a1f2b" />}
    <path d="M-250 420 Q-250 0 -120 -50 L120 -50 Q250 0 250 420Z" fill={BLUE} />
    <path d="M-60 -50 L0 120 L60 -50Z" fill="#f3eee2" />
    {[-1, 1].map((s) => <g key={s}><path d={`M${s * 115} -48 q${s * 70} -5 ${s * 105} 40 l${-s * 20} 18 q${-s * 50} -20 ${-s * 95} -20z`} fill={GOLD} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${s * (150 + i * 14)} -4 l${s * 4} 26`} strokeWidth={4} />)}</g>)}
    {[30, 110, 190].map((y) => <circle key={y} cx={0} cy={y + 20} r={9} fill={GOLD} strokeWidth={3} />)}
    {cloak && <path d="M-170 -40 Q0 40 170 -40 L180 10 Q0 90 -180 10Z" fill="#f6f2ea" />}
    {cloak && [-120, -60, 0, 60, 120].map((x) => <path key={x} d={`M${x} ${20 + Math.abs(x) * -0.15} l-6 14 l6 6 l6 -6z`} fill={INK} stroke="none" />)}
    <rect x={-36} y={-120} width={72} height={80} fill={SKIN} />
    {/* cabelo de trás, ondulado */}
    <path d={`M${-hr * 1.02} ${hy + 40} Q${-hr * 1.25} ${hy - 60} ${-hr * 0.7} ${hy - hr * 0.95} Q0 ${hy - hr * 1.35} ${hr * 0.75} ${hy - hr * 0.95} Q${hr * 1.3} ${hy - 50} ${hr * 1.02} ${hy + 50} Q${hr * 1.1} ${hy + 120} ${hr * 0.85} ${hy + 140} L${-hr * 0.85} ${hy + 140} Q${-hr * 1.1} ${hy + 120} ${-hr * 1.02} ${hy + 40}Z`} fill="#2e2320" />
    <ellipse cx={0} cy={hy + 20} rx={hr * 0.74} ry={hr * 0.95} fill={SKIN} />
    <ellipse cx={-hr * 0.74} cy={hy + 30} rx={16} ry={26} fill={SKIN} /><ellipse cx={hr * 0.74} cy={hy + 30} rx={16} ry={26} fill={SKIN} />
    {/* topete ondulado */}
    <path d={`M${-hr * 0.8} ${hy - 10} Q${-hr * 0.85} ${hy - hr * 0.95} 0 ${hy - hr * 0.95} Q${hr * 0.85} ${hy - hr * 0.95} ${hr * 0.8} ${hy - 10} Q${hr * 0.55} ${hy - 75} ${hr * 0.3} ${hy - 55} Q${hr * 0.1} ${hy - 95} ${-hr * 0.15} ${hy - 60} Q${-hr * 0.45} ${hy - 90} ${-hr * 0.8} ${hy - 10}Z`} fill="#2e2320" />
    {eyes === 'open' ? [-1, 1].map((s) => <g key={s} stroke="none"><ellipse cx={s * hr * 0.3} cy={hy + 10} rx={15} ry={19} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={s * hr * 0.3 + look * 6} cy={hy + 13} r={9} fill="#2b3a55" /><circle cx={s * hr * 0.3 + look * 6 + 3} cy={hy + 9} r={3} fill="#fff" /></g>)
      : [-1, 1].map((s) => <path key={s} d={`M${s * hr * 0.3 - 16} ${hy + 12} q16 10 32 0`} fill="none" strokeWidth={5} />)}
    {[-1, 1].map((s) => <path key={s} d={`M${s * hr * 0.15} ${hy - 22} q${s * 22} -12 ${s * 42} -2`} fill="none" strokeWidth={8} strokeLinecap="round" />)}
    <path d={`M0 ${hy + 22} q-10 34 6 40`} fill="none" strokeWidth={4} strokeLinecap="round" />
    <path d={`M-26 ${hy + 86} q26 12 52 0`} fill="none" strokeWidth={5} strokeLinecap="round" />
    {crown >= 0 && <g transform={`translate(0 ${hy - 120 - crown * 500}) scale(0.95)`}><Crown /></g>}
  </g>;
};

const Paper: React.FC = () => <rect width={W} height={H} fill={PAPER} />;

// ---------- planos ----------
// 1 castelo na névoa, quadro 0 = capa; aproximação lenta
const S1: React.FC<P> = ({d}) => <><Move z={[1, 1.08]} c={[[540, 960], [540, 900]]} t={[0, d]} ease={EO}><V><Sky a="#8fa2b3" b="#ddd5c2" /><circle cx={800} cy={420} r={90} fill="#f4efe2" opacity={0.7} /><Mountains />
  <g transform="translate(540 1040) scale(1.5)"><Castle /></g><Mist y={1180} /></V></Move>
  <V><Label text="DEIN SCHLOSS" x={330} y={560} tx={470} ty={760} at={0.5} /></V></>;
// 2 lago à noite, coroa boiando
const S2: React.FC<P> = () => { const t = useT(); return <V><Sky a="#0e1424" b="#24324c" /><circle cx={760} cy={380} r={70} fill="#e7e2d4" opacity={0.85} />
  <path d="M0 860 Q300 800 540 840 Q800 800 1080 850 L1080 960 L0 960Z" fill="#141a22" />
  <rect y={950} width={W} height={970} fill="#1a2640" /><Ripples y0={1020} n={12} />
  <g transform={`translate(560 ${1300 + Math.sin(t * 2) * 10}) rotate(${-14 + Math.sin(t * 1.6) * 4}) scale(1.6)`}><Crown /></g>
  <ellipse cx={560} cy={1380} rx={260} ry={30} fill="#000" opacity={0.25} />
  <Place text="STARNBERGER SEE · 1886" /><Big text="TOT." y={1640} at={1.4} size={150} color={RED} /></V>; };
// 3 retrato: Ludwig (das bist du)
const S3: React.FC<P> = () => <><Move z={[1, 1.04]} t={[0, 1.2]} ease={EO}><V><rect width={W} height={H} fill="#2a2030" /><ellipse cx={540} cy={1000} rx={520} ry={700} fill="#ffb35a" opacity={0.18} />
  <g transform="translate(540 1400) scale(2.2)"><Ludwig /></g></V></Move>
  <V><Big text="Ludwig" y={420} at={0.1} size={150} font="Lora" /><Big text="(das bist du)" y={500} at={0.25} size={56} font="Lora" /></V></>;
// 4 coroa desce: rei aos 18
const S4: React.FC<P> = ({d}) => { const k = useIn(0.2, 1.3, EO); return <><V><rect width={W} height={H} fill="#3a2a3c" /><path d="M140 0 L140 1920 M940 0 L940 1920" stroke="#5a3a4c" strokeWidth={60} />
  <g transform="translate(540 1350) scale(1.9)"><Ludwig cloak crown={1 - k} look={0} /></g>
  <Place text="MÜNCHEN · 1864" /><Label text="18 JAHRE ALT" x={300} y={1680} tx={430} ty={1420} at={1.2} /><Big text="KÖNIG VON BAYERN" y={420} at={1.25} size={84} color={GOLD} /></V></>; };
// 5 mapa de guerra empurrado para fora
const S5: React.FC<P> = () => { const t = useT(); const x = interpolate(t, [0.5, 1.2], [0, -1200], {...cl, easing: Easing.in(Easing.cubic)});
  return <V><Paper /><g transform={`translate(${x} 0) rotate(${x * 0.01} 540 960)`}>
    <rect x={120} y={500} width={840} height={900} fill="#d8c9a3" stroke={INK} strokeWidth={8} />
    <path d="M200 700 Q400 640 600 760 T900 700 M220 1100 Q500 1000 860 1180" stroke={SEPIA} strokeWidth={6} fill="none" />
    {[[300, 820], [620, 900], [760, 1150], [420, 1180]].map(([a, b], i) => <g key={i} transform={`translate(${a} ${b})`}><rect x={-30} y={-40} width={60} height={80} fill={i % 2 ? '#5d6f8f' : '#8a3a3a'} stroke={INK} strokeWidth={5} /><circle cy={-62} r={24} fill={i % 2 ? '#5d6f8f' : '#8a3a3a'} stroke={INK} strokeWidth={5} /></g>)}
    <path d="M330 860 L580 900" stroke={RED} strokeWidth={14} markerEnd="" /><path d="M560 880 l30 20 l-36 12z" fill={RED} />
    <text x={540} y={600} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={72} fill={INK}>KRIEG</text></g>
    <Big text="KRIEG? NEIN." y={1000} at={0.9} size={120} color={RED} /></V>; };
// 6 ópera: palco com cisne, Ludwig sozinho no camarote
const S6: React.FC<P> = () => { const t = useT(); const c = useIn(0, 0.7, EO); return <V><rect width={W} height={H} fill="#140c10" />
  <rect x={60} y={300} width={960} height={900} fill="#2c3e5c" /><circle cx={720} cy={520} r={60} fill="#e7e2d4" opacity={0.8} />
  <path d="M60 1000 Q300 960 540 990 Q800 960 1020 1000 L1020 1200 L60 1200Z" fill="#1d2b44" />
  <g transform={`translate(${430 + t * 40} 960) scale(1.3)`}><path d="M-120 20 Q-60 60 80 40 Q130 30 120 0 L-120 0Z" fill="#f4f0e6" stroke={INK} strokeWidth={5} /><path d="M70 10 Q130 -10 110 -90 Q100 -140 60 -130 Q40 -125 50 -110 Q90 -110 80 -60 Q60 -10 20 0Z" fill="#f4f0e6" stroke={INK} strokeWidth={5} /><path d="M50 -128 l-26 6 l24 8z" fill="#e08a2a" stroke={INK} strokeWidth={3} /></g>
  <path d={`M60 300 L${60 + 420 * (1 - c)} 300 Q${30 + 380 * (1 - c)} 760 ${60 + 440 * (1 - c)} 1200 L60 1200Z`} fill="#8a1f2b" stroke={INK} strokeWidth={6} />
  <path d={`M1020 300 L${1020 - 420 * (1 - c)} 300 Q${1050 - 380 * (1 - c)} 760 ${1020 - 440 * (1 - c)} 1200 L1020 1200Z`} fill="#8a1f2b" stroke={INK} strokeWidth={6} />
  <path d="M0 0 H1080 V300 Q540 360 0 300Z" fill="#6b1622" stroke={INK} strokeWidth={6} />
  <rect x={0} y={1200} width={W} height={720} fill="#21141a" />
  <path d="M300 1480 Q540 1420 780 1480 L780 1600 L300 1600Z" fill="#6b1622" stroke={GOLD} strokeWidth={8} />
  <g transform="translate(540 1500) scale(0.5)"><g opacity={0.95}><circle cy={-250} r={110} fill="#0b0810" /><path d="M-240 120 Q-240 -40 -110 -100 L110 -100 Q240 -40 240 120Z" fill="#0b0810" /></g></g>
  <Label text="RICHARD WAGNER" x={540} y={1330} tx={560} ty={1060} at={0.6} size={46} /></V>; };
// 7 contas e carimbo BEZAHLT
const S7: React.FC<P> = () => { const s = usePop(1.0, 8); return <><V><Paper />
  {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${540 + (random('b' + i) - 0.5) * 200} ${900 + i * 30}) rotate(${(random('r' + i) - 0.5) * 22})`}><rect x={-300} y={-380} width={600} height={760} fill="#f8f3e6" stroke={INK} strokeWidth={5} />
    <text x={-250} y={-290} fontFamily="Lora" fontWeight={700} fontSize={48} fill={INK}>Rechnung</text>{[0, 1, 2, 3, 4, 5].map((j) => <rect key={j} x={-250} y={-220 + j * 70} width={340 - (j % 3) * 60} height={16} fill="#c9bfa8" />)}</g>)}
  <Stamp text="BEZAHLT" x={540} y={1060} scale={s * 2.1} rot={-10} /><Place text="MÜNCHEN · 1864" /></V></>; };
// 8 trenó dourado à noite na neve, esquerda → direita
const S8: React.FC<P> = ({d}) => { const t = useT(); const x = interpolate(t, [0, d], [170, 700]);
  return <V><Sky a="#0b1020" b="#2a3a5a" /><circle cx={820} cy={330} r={80} fill="#f2eee2" />
    <path d="M0 1000 L220 760 L420 900 L640 680 L860 880 L1080 760 L1080 1920 L0 1920Z" fill="#33415e" />
    <path d="M0 1240 Q540 1160 1080 1240 L1080 1920 L0 1920Z" fill="#e8eef5" />
    <g transform={`translate(${x} 1330)`}>
      {[-260, 260].map((dx, i) => <g key={i} transform={`translate(${dx + 40} -150)`}><rect x={-6} y={-40} width={12} height={160} fill="#6b4a2a" /><path d={`M0 -40 q${-14 + Math.sin(t * 20 + i) * 6} -30 0 -70 q${14 + Math.sin(t * 17) * 6} 30 0 70`} fill="#ffb35a" /><circle cy={-60} r={60} fill="#ffb35a" opacity={0.18} /></g>)}
      <path d="M-200 0 Q-230 -60 -190 -120 L120 -120 Q200 -140 220 -220 Q250 -120 180 -20 Q120 20 -200 0Z" fill={GOLD} stroke={INK} strokeWidth={6} />
      <path d="M-230 30 Q60 40 260 20 Q300 15 300 -10" fill="none" stroke={INK} strokeWidth={8} />
      <g transform="translate(-40 -110) scale(0.42)"><Ludwig cloak look={1} /></g>
      <circle cx={140} cy={-160} r={14} fill="#ffb35a" />
    </g><Snow /><Label text="NACHTS" x={300} y={560} tx={x - 60} ty={1120} at={0.8} /></V>; };
// 9 planta sendo desenhada (POV)
const S9: React.FC<P> = ({d}) => { const k = useIn(0, d, Easing.linear); return <V><rect width={W} height={H} fill="#1f3550" />
  {Array.from({length: 18}, (_, i) => <path key={i} d={`M0 ${i * 110} H1080 M${i * 110} 0 V1920`} stroke="#3c5a80" strokeWidth={2} />)}
  <g transform="translate(540 1060) scale(2.3)" fill="none" stroke="#e6f0ff" strokeWidth={3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k}>
    <path pathLength={1} d="M-150 80 V-60 H100 V80 M-40 -10 V-200 H30 V-10 M-52 -200 L-5 -330 L42 -200 M70 80 V-120 H126 V80 M60 -120 L98 -220 L136 -120 M-200 80 V-90 H-140 V80 M-212 -90 L-170 -190 L-128 -90" />
  </g><Big text="UND DU BAUST." y={1680} at={0.05} size={100} /></V>; };
// 10–12 três castelos
const S10: React.FC<P> = () => <><Move z={[1.12, 1.12]} c={[[540, 980], [540, 980]]} t={[0, 1]}><V><Sky a="#9fb7cc" b="#e2dccb" /><Mountains />
  <g transform="translate(540 1060) scale(1.6)"><Castle /></g><Mist y={1200} o={0.35} /></V></Move>
  <V><Label text="NEUSCHWANSTEIN" x={540} y={1600} tx={540} ty={1240} at={0.05} size={60} rot={-2} /></V></>;
const S11: React.FC<P> = () => <V><Sky a="#a7c0a0" b="#e6e0c8" /><path d="M0 900 L300 700 L560 860 L820 680 L1080 860 L1080 1920 L0 1920Z" fill="#4f6a4a" />
  <rect y={1180} width={W} height={740} fill="#6f8a5a" />
  <g transform="translate(540 1100)" stroke={INK} strokeWidth={6} strokeLinejoin="round"><rect x={-330} y={-120} width={660} height={200} fill="#f1ead8" /><rect x={-110} y={-200} width={220} height={120} fill="#f1ead8" /><path d="M-130 -200 L0 -280 L130 -200Z" fill="#c8bfa8" />
    {[-260, -180, -100, 100, 180, 260].map((x) => <rect key={x} x={x - 20} y={-80} width={40} height={90} fill={BLUE} />)}<rect x={-40} y={-10} width={80} height={90} fill="#5a4636" /></g>
  <ellipse cx={540} cy={1420} rx={300} ry={70} fill="#7fa6c9" stroke={INK} strokeWidth={6} /><path d="M540 1410 q-10 -100 0 -160 q10 60 0 160" fill="#dff0ff" stroke="#fff" strokeWidth={4} />
  <Label text="LINDERHOF" x={540} y={1700} tx={540} ty={1260} at={0.05} size={60} rot={2} /></V>;
const S12: React.FC<P> = () => <><Move z={[1, 1.06]} t={[0, 2.2]} ease={EO}><V><Sky a="#a9c2d6" b="#eae2cc" /><rect y={1000} width={W} height={920} fill="#4f7aa0" /><Ripples y0={1300} n={8} />
  <path d="M0 1010 Q540 940 1080 1010 L1080 1140 L0 1140Z" fill="#5f7a4a" />
  <g transform="translate(540 990)" stroke={INK} strokeWidth={5} strokeLinejoin="round"><rect x={-470} y={-130} width={940} height={170} fill="#f3ecd9" /><rect x={-150} y={-190} width={300} height={70} fill="#f3ecd9" />
    {Array.from({length: 19}, (_, i) => <rect key={i} x={-450 + i * 49} y={-100} width={22} height={60} fill={BLUE} strokeWidth={3} />)}{[-120, -60, 0, 60, 120].map((x) => <path key={x} d={`M${x - 10} -190 v-24 h20 v24`} fill="#d8d0bc" strokeWidth={3} />)}</g></V></Move>
  <V><Label text="HERRENCHIEMSEE" x={540} y={560} tx={540} ty={830} at={0.05} size={60} rot={-2} /><Big text="EIN ZWEITES VERSAILLES" y={1600} at={1.1} size={72} color={GOLD} /></V></>;
// 13 moedas caindo + contador
const S13: React.FC<P> = ({d}) => { const t = useT(); const n = Math.round(interpolate(t, [0.3, d - 0.8], [0, 14000000], {...cl, easing: Easing.in(Easing.quad)}));
  return <V><rect width={W} height={H} fill="#2a1d14" />
    {Array.from({length: 40}, (_, i) => { const y = (random('cy' + i) * 2400 + t * (600 + random('cv' + i) * 500)) % 2400 - 300; return <g key={i} transform={`translate(${random('cx' + i) * W} ${y}) scale(${Math.cos(t * 6 + i)} 1)`}><circle r={44} fill={GOLD} stroke={INK} strokeWidth={5} /><text y={16} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={44} fill="#8a6a1a">M</text></g>; })}
    <g transform="translate(540 960)"><rect x={-470} y={-150} width={940} height={260} rx={20} fill="#f8f3e6" stroke={INK} strokeWidth={8} />
      <text y={20} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={120} fill={RED}>{n.toLocaleString('de-DE')}</text><text y={90} textAnchor="middle" fontFamily="Oswald" fontWeight={600} fontSize={52} fill={INK} letterSpacing={6}>MARK SCHULDEN</text></g></V>; };
// 14 laudo: médicos em silhueta + dossiê com carimbo GEISTESKRANK
const S14: React.FC<P> = () => { const s = usePop(1.9, 8); return <V><Paper />
  <g transform="translate(540 560)">{[-330, -110, 110, 330].map((x, i) => <g key={x} transform={`translate(${x} 0)`} fill="#2a2228"><circle cy={-120} r={70} /><path d="M-110 160 Q-110 -30 0 -40 Q110 -30 110 160Z" /><rect x={-60} y={-215} width={120} height={60} rx={10} /><path d="M-90 -160 h180" stroke="#2a2228" strokeWidth={16} /></g>)}</g>
  <g transform="translate(540 1230) rotate(-3)"><rect x={-400} y={-360} width={800} height={720} fill="#f8f3e6" stroke={INK} strokeWidth={7} />
    <text y={-260} textAnchor="middle" fontFamily="Lora" fontWeight={700} fontSize={66} fill={INK}>Ärztliches Gutachten</text><text y={-190} textAnchor="middle" fontFamily="Oswald" fontWeight={600} fontSize={44} fill={SEPIA}>8. JUNI 1886</text>
    {[0, 1, 2, 3, 4, 5].map((j) => <rect key={j} x={-320} y={-110 + j * 64} width={640 - (j % 3) * 120} height={16} fill="#c9bfa8" />)}</g>
  <Stamp text="VERRÜCKT" x={540} y={1320} scale={s * 1.9} rot={-12} /><Place text="MÜNCHEN · JUNI 1886" /></V>; };
// 15 close: carimbo NIE UNTERSUCHT
const S15: React.FC<P> = () => { const s = usePop(0.15, 8); return <><Move z={[1.5, 1.5]} c={[[540, 1230], [540, 1230]]} t={[0, 1]}><V><Paper />
  <g transform="translate(540 1230) rotate(-3)"><rect x={-400} y={-360} width={800} height={720} fill="#f8f3e6" stroke={INK} strokeWidth={7} />{[0, 1, 2, 3, 4, 5].map((j) => <rect key={j} x={-320} y={-110 + j * 64} width={640 - (j % 3) * 120} height={16} fill="#c9bfa8" />)}</g>
  <Stamp text="VERRÜCKT" x={540} y={1320} scale={1.9} rot={-12} /></V></Move>
  <V><Stamp text="NIE UNTERSUCHT" x={540} y={560} scale={s * 1.45} rot={5} color={BLUE} /></V></>; };
// 16 coroa retirada + Schloss Berg na margem
const S16: React.FC<P> = () => { const k = useIn(0.1, 0.9, EIO); return <V><Sky a="#5a6a80" b="#b8b6a8" /><rect y={1100} width={W} height={820} fill="#2f4766" /><Ripples y0={1250} n={8} />
  <path d="M0 1100 Q400 1020 1080 1080 L1080 1120 L0 1120Z" fill="#3f4a3c" />
  <g transform="translate(700 1010)" stroke={INK} strokeWidth={5} strokeLinejoin="round"><rect x={-120} y={-160} width={240} height={180} fill="#e6dfcf" /><rect x={60} y={-260} width={70} height={280} fill="#e6dfcf" /><path d="M52 -260 L95 -330 L138 -260Z" fill="#6a5040" />{[-80, -20, 40].map((x) => <rect key={x} x={x} y={-110} width={26} height={44} fill={BLUE} />)}</g>
  <g transform={`translate(540 ${1550 - k * 900}) rotate(${-k * 20}) scale(1.3)`} opacity={1 - k * 0.6}><Crown /></g>
  <Place text="SCHLOSS BERG · 12. JUNI 1886" /><Big text="ABGESETZT." y={1700} at={0.7} size={110} color={RED} /></V>; };
// 17 dois homens andando na margem ao anoitecer (esquerda → direita), chuva fina
const S17: React.FC<P> = ({d}) => { const t = useT(); const x = interpolate(t, [0, d], [220, 620]);
  return <V><Sky a="#2a3044" b="#6a6a70" /><rect y={1180} width={W} height={740} fill="#1e2a3c" /><Ripples y0={1300} n={8} />
    <path d="M0 1080 Q540 1040 1080 1100 L1080 1190 L0 1190Z" fill="#2c3328" />
    <g transform={`translate(${x} 1150)`}><Figure ph={t * 5} gait="walk" s={0.55} color="#0d0b10" /></g>
    <g transform={`translate(${x + 170} 1150)`}><Figure ph={t * 5 + 1.4} gait="walk" s={0.5} color="#0d0b10" /></g>
    <Rain /><Place text="13. JUNI 1886 · ABEND" /><Label text="DU" x={300} y={640} tx={x + 10} ty={930} at={0.5} /><Label text="DEIN ARZT" x={800} y={700} tx={x + 190} ty={960} at={1.2} /></V>; };
// 18 momento parado: lanternas na água rasa
const S18: React.FC<P> = () => { const t = useT(); return <V><rect width={W} height={H} fill="#070a12" /><rect y={900} width={W} height={1020} fill="#0e1626" /><Ripples y0={1000} n={14} />
  {[[300, 1050], [760, 1120], [520, 1300]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={160} fill="#ffb35a" opacity={0.12 + Math.sin(t * 3 + i) * 0.02} /><rect x={x - 18} y={y - 30} width={36} height={50} fill="#ffb35a" stroke={INK} strokeWidth={4} /><path d={`M${x} ${y + 40} v240`} stroke="#ffb35a" strokeWidth={10} opacity={0.25} /></g>)}
  <path d="M380 1560 q60 -20 120 0 q60 20 120 0" fill="none" stroke="#3a4a60" strokeWidth={10} /><g transform="translate(470 1540) rotate(-8)"><path d="M-60 0 Q0 -40 60 0Z" fill="#0d0b10" /><rect x={-70} y={-4} width={140} height={14} rx={6} fill="#0d0b10" /></g>
  <Place text="13. JUNI 1886 · NACHT" at={0.3} /></V>; };
// 19 três perguntas
const S19: React.FC<P> = () => { const a = usePop(0.05, 9), b = usePop(0.75, 9), c = usePop(1.45, 9);
  const card = (txt: string, y: number, p: number, r: number) => p > 0.01 && <g transform={`translate(540 ${y}) rotate(${r}) scale(${p})`}><rect x={-380} y={-110} width={760} height={200} rx={12} fill="#fbf7ec" stroke={INK} strokeWidth={8} strokeDasharray="22 12" /><text y={30} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={110} fill={INK}>{txt}</text></g>;
  return <V><rect width={W} height={H} fill="#141b2a" />{card('UNFALL?', 620, a, -3)}{card('SELBSTMORD?', 960, b, 2)}{card('MORD?', 1300, c, -2)}</V>; };
// 20 contorno tracejado + carimbo
const S20: React.FC<P> = () => { const s = usePop(0.6, 8); return <V><rect width={W} height={H} fill="#141b2a" />
  <g transform="translate(540 1300) scale(1.6)" fill="rgba(200,225,255,0.12)" stroke="#e8f2ff" strokeWidth={6} strokeDasharray="16 10" style={{filter: 'drop-shadow(0 0 8px #9cc8ff)'}}><circle cy={-250} r={110} /><path d="M-240 300 Q-240 -40 -110 -100 L110 -100 Q240 -40 240 300Z" /></g>
  <text x={540} y={1110} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={200} fill="#e8f2ff" opacity={0.8}>?</text>
  <Stamp text="UNGEKLÄRT" x={540} y={560} scale={s * 1.6} rot={-8} /></V>; };
// 21 portão do castelo abre; visitantes de 1886 entram (esq → dir)
const S21: React.FC<P> = ({d}) => { const t = useT(); const g = useIn(0.1, 1.0, EO); return <V><Sky a="#a9bccc" b="#e6dfcc" />
  <g transform="translate(540 1000)" stroke={INK} strokeWidth={7} strokeLinejoin="round"><rect x={-420} y={-500} width={840} height={760} fill="#e8e1cf" /><rect x={-480} y={-620} width={160} height={880} fill="#e8e1cf" /><rect x={320} y={-620} width={160} height={880} fill="#e8e1cf" />
    <path d="M-500 -620 L-400 -780 L-300 -620Z M300 -620 L400 -780 L500 -620Z" fill="#4a5a70" /><path d="M-170 260 V-80 Q0 -220 170 -80 V260Z" fill="#1d1612" />
    <g transform={`translate(-170 0) scale(${1 - g * 0.85} 1)`}><path d="M0 260 V-80 Q85 -150 170 -165 V260Z" fill="#7a5532" /></g>
    <g transform={`translate(170 0) scale(${1 - g * 0.85} 1)`}><path d="M0 260 V-80 Q-85 -150 -170 -165 V260Z" fill="#7a5532" /></g></g>
  <rect y={1260} width={W} height={660} fill="#9a9480" />
  {[0, 1, 2, 3].map((i) => { const x = interpolate(t, [0, d], [-60 - i * 150, 360 - i * 150]); return <g key={i} transform={`translate(${x} 1380)`}><Figure ph={t * 5 + i} gait="walk" s={0.34} color={['#3a2a2a', '#2a3a4a', '#4a3a2a', '#2a2a3a'][i]} /></g>; })}
  <Place text="1. AUGUST 1886" /><Big text="GEÖFFNET." y={1700} at={0.9} size={110} color={RED} /></V>; };
// 22 hoje: multidão + contador
const S22: React.FC<P> = ({d}) => { const t = useT(); const n = Math.round(interpolate(t, [0.2, d - 0.6], [0, 1000000], {...cl, easing: EO}));
  return <V><Sky a="#7fb0e0" b="#dfe9f0" /><Mountains c="#6a7f88" c2="#5a7a4a" /><g transform="translate(540 960) scale(1.3)"><Castle /></g>
    <rect y={1350} width={W} height={570} fill="#8a8a78" />
    {Array.from({length: 70}, (_, i) => { const x = random('px' + i) * W, y = 1380 + random('py' + i) * 460, s = 0.7 + (y - 1380) / 460; return <g key={i} transform={`translate(${x + Math.sin(t * 3 + i) * 4} ${y}) scale(${s})`} fill={['#c8262c', '#2c3e5c', '#e0b030', '#3a6a4a', '#6a3a7a'][i % 5]}><circle cy={-50} r={12} fill="#e9c3a0" /><rect x={-14} y={-38} width={28} height={40} rx={8} /></g>; })}
    <g transform="translate(540 520)"><rect x={-430} y={-120} width={860} height={220} rx={18} fill="#f8f3e6" stroke={INK} strokeWidth={8} /><text y={20} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={110} fill={RED}>{n.toLocaleString('de-DE')}+</text><text y={80} textAnchor="middle" fontFamily="Oswald" fontWeight={600} fontSize={46} fill={INK} letterSpacing={6}>BESUCHER PRO JAHR</text></g>
    <Place text="HEUTE" /></V>; };
// 23–24 volta ao castelo na névoa (eco do quadro 0): afastamento + citação
const S23: React.FC<P> = ({d}) => <><Move z={[1.25, 1.0]} c={[[540, 900], [540, 960]]} t={[0, d]} ease={EO}><V><Sky a="#7d8fa2" b="#d2cab8" /><circle cx={800} cy={420} r={90} fill="#f4efe2" opacity={0.6} /><Mountains />
  <g transform="translate(540 1040) scale(1.5)"><Castle lit={0.9} /></g><Mist y={1180} o={0.6} /></V></Move>
  <V><Big text="„Ein ewiges Rätsel" y={1540} at={0.2} size={76} font="Lora" /><Big text="will ich bleiben …“" y={1640} at={0.5} size={76} font="Lora" /><Big text="– Ludwig II., 1876" y={1730} at={0.9} size={44} font="Lora" color="#e9dcc0" /></V></>;
const S24: React.FC<P> = () => { const s = usePop(0.35, 8); return <><V><Sky a="#7d8fa2" b="#d2cab8" /><circle cx={800} cy={420} r={90} fill="#f4efe2" opacity={0.6} /><Mountains />
  <g transform="translate(540 1040) scale(1.5)"><Castle lit={0.9} /></g><Mist y={1180} o={0.6} /></V>
  <V><Stamp text="RÄTSEL" x={540} y={1560} scale={s * 2} rot={-8} /></V></>; };

// [nome, início (s), componente, entrada]
const T0 = [0.15, 2.69, 6.65, 7.82, 10.26, 11.92, 14.04, 16.79, 20.63, 21.7, 22.94, 23.85, 26.29, 30.14, 33.94, 35.92, 38.42, 42.33, 45.11, 47.62, 49.31, 51.82, 54.51, 56.73];
const SH: [string, React.FC<P>, Entry][] = [
  ['Schloss', S1, {}], ['See', S2, {shake: [0, 0.4, 14]}], ['Ludwig', S3, {flash: true}], ['König', S4, {punch: true}],
  ['Krieg', S5, {whip: 1}], ['Oper', S6, {}], ['Schulden', S7, {punch: true, shake: [1.0, 1.4, 14]}], ['Schlitten', S8, {whip: 1}],
  ['Baust', S9, {}], ['Neuschwanstein', S10, {punch: true}], ['Linderhof', S11, {punch: true}], ['Herrenchiemsee', S12, {punch: true}],
  ['Geld', S13, {}], ['Gutachten', S14, {whip: 1, shake: [1.9, 2.3, 14]}], ['Nie untersucht', S15, {shake: [0.15, 0.55, 16]}], ['Berg', S16, {whip: 1}],
  ['Spaziergang', S17, {}], ['Wasser', S18, {}], ['Fragen', S19, {}], ['Ungeklärt', S20, {shake: [0.6, 1.0, 14]}],
  ['Geöffnet', S21, {whip: 1}], ['Heute', S22, {punch: true}], ['Rätsel', S23, {}], ['Geschafft', S24, {}],
];
export const TOTAL_LUDWIG = 58.8;
export const SHOTS_LUDWIG = SH.map(([n], i) => ({name: n, from: i === 0 ? 0 : T0[i], to: i + 1 < SH.length ? T0[i + 1] : TOTAL_LUDWIG}));
export const ShortLudwig: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    {SH.map(([name, C, e], i) => { const {from, to} = SHOTS_LUDWIG[i];
      return <Sequence key={name} name={name} from={Math.round(from * FPS)} durationInFrames={Math.round(to * FPS) - Math.round(from * FPS)}>
        <Cut e={e}><C d={to - from} /><Grain /></Cut>
      </Sequence>; })}
  </AbsoluteFill>
);
