// Channel identity boards: 5 concepts (logo, avatar, banner, thumbnail, palette, chapter card, watermark)
import React from 'react';
import {AbsoluteFill} from 'remotion';
import './fonts';
import {INK} from './art';
import {Figure} from './fx2';
import {Rim, SilDefs} from './Gancho3';

type Th = {key: string; title: string; name: string; pt: string; handle: string; tag: string; bg: string; fg: string; sub: string; pal: [string, string][]; fonts: string};
export const THEMES: Th[] = [
  {key: 'nacht', title: 'MODELO 1 · NOITE E CONTRALUZ', name: 'DU LEBST GESCHICHTE', pt: 'Você vive a História', handle: '@dulebstgeschichte', tag: 'Was wäre, wenn du als … geboren wärst?', bg: '#0e1530', fg: '#fff', sub: '#9fb0d8',
    pal: [['#0e1530', 'azul-noite'], ['#ff9a3c', 'contraluz'], ['#f4efe2', 'papel'], ['#1f1a1d', 'tinta'], ['#d8402e', 'alerta']], fonts: 'Oswald Bold + Lora itálico'},
  {key: 'sonne', title: 'MODELO 2 · PÔR DO SOL CINEMA', name: 'DEIN ANDERES ICH', pt: 'Seu outro eu', handle: '@deinanderesich', tag: 'Ein Leben. Erzählt, als wäre es deins.', bg: '#1d1030', fg: '#fff', sub: '#f3b58a',
    pal: [['#ff8a3d', 'laranja'], ['#e2456a', 'magenta'], ['#5b2a86', 'roxo'], ['#1d1030', 'noite'], ['#ffe2a8', 'sol']], fonts: 'Oswald Medium espaçado'},
  {key: 'vhs', title: 'MODELO 3 · FITA VHS / REBOBINAR', name: 'SPUL ZURÜCK', pt: 'Rebobina!', handle: '@spulzurueck', tag: '◀◀ Spul zurück. Du bist dran.', bg: '#0c2a2e', fg: '#fff', sub: '#7fd6cf',
    pal: [['#0c2a2e', 'petróleo'], ['#ff7a2f', 'laranja VHS'], ['#3fd0c4', 'ciano'], ['#ff3b5c', 'vermelho'], ['#f6f1e4', 'branco']], fonts: 'Oswald Bold + efeito RGB'},
  {key: 'akte', title: 'IDENTIDADE ESCOLHIDA · ARQUIVO / DOSSIÊ', name: 'Du lebst Geschichte', pt: 'Você vive a História', handle: '@dulebstgeschichte', tag: 'Akte: DU. Geboren in einer anderen Zeit.', bg: '#e9dcc0', fg: INK, sub: '#6b5536',
    pal: [['#e9dcc0', 'papel velho'], ['#c8262c', 'carimbo'], ['#2c3e5c', 'azul tinta'], ['#6b5536', 'sépia'], ['#1f1a1d', 'tinta']], fonts: 'Lora Bold itálico + Oswald'},
  {key: 'umriss', title: 'MODELO 5 · CONTORNO TRACEJADO', name: 'ZEITZEUGE DU', pt: 'Testemunha da época: você', handle: '@zeitzeugedu', tag: '… du als jemand anderes geboren wärst?', bg: '#08122b', fg: '#e8f2ff', sub: '#9cc8ff',
    pal: [['#08122b', 'azul-profundo'], ['#9cc8ff', 'brilho'], ['#e8f2ff', 'contorno'], ['#ffcf5a', 'dourado'], ['#ff5a4e', 'destaque']], fonts: 'Oswald Bold vazado'},
];

const G = (id: string, a: string, b: string, vert = true) => <linearGradient id={id} x1={0} y1={0} x2={vert ? 0 : 1} y2={vert ? 1 : 0}><stop offset={0} stopColor={a} /><stop offset={1} stopColor={b} /></linearGradient>;
const Bust: React.FC<{fill?: string; stroke?: string; dash?: boolean}> = ({fill = '#0b0812', stroke = 'none', dash}) => (
  <g fill={fill} stroke={stroke} strokeWidth={dash ? 7 : 0} strokeDasharray={dash ? '16 10' : undefined}>
    <circle cx={0} cy={-55} r={66} /><path d="M-150 210 Q-150 55 0 40 Q150 55 150 210Z" /></g>
);
const Lines: React.FC<{w: number; h: number; o?: number}> = ({w, h, o = 0.1}) => <g opacity={o}>{Array.from({length: Math.ceil(h / 8)}, (_, i) => <rect key={i} y={i * 8} width={w} height={3} fill="#000" />)}</g>;
const RGB: React.FC<{children: (c: string) => React.ReactNode}> = ({children}) => <g>
  <g transform="translate(-6 0)" opacity={0.8}>{children('#ff3b5c')}</g><g transform="translate(6 0)" opacity={0.8}>{children('#3fd0c4')}</g>{children('#fff')}</g>;

// ---------- logo wordmark, origin = center ----------
export const Logo: React.FC<{v: number; s?: number}> = ({v, s = 1}) => {
  const t = THEMES[v];
  return <g transform={`scale(${s})`}>{[
    <g key={0}><text textAnchor="middle" y={30} fontFamily="Oswald" fontWeight={700} fontSize={110} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke" letterSpacing={4}>DU LEBST <tspan fill="#ff9a3c">GESCHICHTE</tspan></text>
      <rect x={-300} y={58} width={600} height={6} fill="#ff9a3c" /><text textAnchor="middle" y={108} fontFamily="Lora" fontStyle="italic" fontSize={34} fill="#dfe6f7">{t.tag}</text></g>,
    <g key={1}><text textAnchor="middle" y={-5} fontFamily="Oswald" fontWeight={500} fontSize={80} fill="#fff" letterSpacing={22}>DEIN ANDERES</text>
      <text textAnchor="middle" y={130} fontFamily="Oswald" fontWeight={700} fontSize={120} fill="url(#sunTxt)" stroke="#1d1030" strokeWidth={4} letterSpacing={30} style={{filter: 'drop-shadow(0 4px 8px rgba(0,0,0,.45))'}}>ICH</text>
      <defs>{G('sunTxt', '#fff1c8', '#ffb06a')}</defs></g>,
    <g key={2}><RGB>{(c) => <text textAnchor="middle" y={40} fontFamily="Oswald" fontWeight={700} fontSize={130} fill={c} letterSpacing={6}>SPUL ZURÜCK</text>}</RGB>
      <g transform="translate(-330 -110)"><rect width={170} height={50} rx={6} fill="#ff7a2f" /><text x={85} y={37} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={34} fill="#0c2a2e">◀◀ REW</text></g>
      <text textAnchor="middle" y={100} fontFamily="Oswald" fontWeight={500} fontSize={32} fill="#7fd6cf" letterSpacing={8}>DEIN LEBEN IN EINER ANDEREN ZEIT</text></g>,
    <g key={3}><text textAnchor="middle" y={40} fontFamily="Lora" fontWeight={700} fontStyle="italic" fontSize={120} fill={INK}>Du lebst Geschichte</text>
      <g transform="translate(575 -95) rotate(-12) scale(0.85)" opacity={0.9}><rect x={-75} y={-42} width={150} height={84} rx={8} fill="none" stroke="#c8262c" strokeWidth={8} /><text y={22} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={60} fill="#c8262c">DU</text></g>
      <path d="M-330 75 H330" stroke={INK} strokeWidth={3} strokeDasharray="4 8" /><text textAnchor="middle" y={118} fontFamily="Oswald" fontWeight={500} fontSize={30} fill="#6b5536" letterSpacing={6}>AKTE Nr. 001 · GEBOREN IN EINER ANDEREN ZEIT</text></g>,
    <g key={4} style={{filter: 'drop-shadow(0 0 10px #9cc8ff)'}}><text textAnchor="middle" y={40} fontFamily="Oswald" fontWeight={700} fontSize={140} fill="rgba(200,225,255,0.12)" stroke="#e8f2ff" strokeWidth={5} strokeDasharray="14 8" letterSpacing={8}>ZEITZEUGE DU</text>
      <text textAnchor="middle" y={110} fontFamily="Lora" fontStyle="italic" fontSize={36} fill="#ffcf5a">Du warst dabei.</text></g>,
  ][v]}</g>;
};

// ---------- avatar art in a 400x400 box centred on 0,0 ----------
export const Avatar: React.FC<{v: number}> = ({v}) => [
  <g key={0}><circle r={200} fill="#0e1530" /><circle cy={-20} r={150} fill="url(#av0)" /><defs><radialGradient id="av0"><stop offset={0} stopColor="#ff9a3c" stopOpacity={0.75} /><stop offset={1} stopColor="#ff9a3c" stopOpacity={0} /></radialGradient></defs>
    <Rim><g transform="translate(0 30)"><Bust /></g></Rim><text y={8} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={84} fill="#ff9a3c">?</text></g>,
  <g key={1}><circle r={200} fill="url(#av1)" /><defs>{G('av1', '#5b2a86', '#ff8a3d')}</defs><circle cy={60} r={95} fill="#ffe2a8" /><rect x={-200} y={95} width={400} height={120} fill="#1d1030" />
    <g transform="translate(0 40) scale(0.9)"><Bust fill="#1d1030" /></g></g>,
  <g key={2}><circle r={200} fill="#0c2a2e" /><g transform="translate(0 35)"><g transform="translate(-8 0)"><Bust fill="#ff3b5c" /></g><g transform="translate(8 0)"><Bust fill="#3fd0c4" /></g><Bust fill="#f6f1e4" /></g>
    <Lines w={400} h={400} o={0.18} /><text x={0} y={-120} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={56} fill="#ff7a2f">◀◀</text></g>,
  <g key={3}><circle r={200} fill="#e9dcc0" /><g transform="rotate(-6)"><rect x={-120} y={-150} width={240} height={290} fill="#fbf7ec" stroke={INK} strokeWidth={5} /><rect x={-100} y={-130} width={200} height={200} fill="#b8a27a" />
    <clipPath id="av3c"><rect x={-100} y={-130} width={200} height={200} /></clipPath><g clipPath="url(#av3c)"><g transform="translate(0 0) scale(0.75)"><Bust fill="#5a4630" /></g></g>
    <text y={115} textAnchor="middle" fontFamily="Permanent Marker" fontSize={30} fill={INK}>du?</text></g>
    <g transform="translate(78 -95) rotate(-15) scale(0.8)" opacity={0.92}><circle r={52} fill="none" stroke="#c8262c" strokeWidth={7} /><text y={14} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={40} fill="#c8262c">AKTE</text></g></g>,
  <g key={4}><circle r={200} fill="#08122b" /><g transform="translate(0 40)" style={{filter: 'drop-shadow(0 0 10px #9cc8ff)'}}><Bust fill="rgba(200,225,255,0.12)" stroke="#e8f2ff" dash /></g>
    <text y={5} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={80} fill="#ffcf5a">?</text></g>,
][v];

// ---------- banner art, 2560 x 423 (desktop visible strip) ----------
const walkers = (c: string, rim?: string) => [[-1050, 0.3, 1.0], [-850, 2.1, 0.85], [820, 1.2, 0.9], [1020, 3.0, 1.05]].map(([x, ph, sc], i) =>
  <g key={i} transform={`translate(${1280 + (x as number)} 410) scale(${0.45 * (sc as number)}) ${x > 0 ? 'scale(-1 1)' : ''}`}>{rim ? <Rim c={rim}><Figure ph={ph as number} gait="walk" color={c} helmet={i === 2} /></Rim> : <Figure ph={ph as number} gait="walk" color={c} helmet={i === 2} />}</g>);
export const Banner: React.FC<{v: number}> = ({v}) => <g>
  {[
    <g key={0}><rect width={2560} height={423} fill="url(#b0)" /><defs>{G('b0', '#0a1028', '#1d2a5a')}</defs><ellipse cx={1280} cy={470} rx={1300} ry={200} fill="url(#b0g)" /><defs><radialGradient id="b0g"><stop offset={0} stopColor="#ff9a3c" stopOpacity={0.55} /><stop offset={1} stopColor="#ff9a3c" stopOpacity={0} /></radialGradient></defs>{walkers('#0b0812', '#ff9a3c')}</g>,
    <g key={1}><rect width={2560} height={423} fill="url(#b1)" /><defs>{G('b1', '#5b2a86', '#ff8a3d')}</defs><circle cx={1900} cy={380} r={120} fill="#ffe2a8" opacity={0.9} /><rect y={360} width={2560} height={63} fill="#1d1030" />{walkers('#1d1030')}</g>,
    <g key={2}><rect width={2560} height={423} fill="#0c2a2e" /><Lines w={2560} h={423} o={0.2} />{[60, 210, 330].map((y) => <rect key={y} y={y} width={2560} height={8} fill="#fff" opacity={0.1} />)}{walkers('#3fd0c4')}
      <text x={560} y={380} fontFamily="Oswald" fontWeight={600} fontSize={40} fill="#ff7a2f">▶ PLAY  00:00:07</text><text x={2000} y={380} textAnchor="end" fontFamily="Oswald" fontWeight={600} fontSize={40} fill="#fff" opacity={0.7}>SP · 18??</text></g>,
    <g key={3}><rect width={2560} height={423} fill="#e9dcc0" />{[[-1090, -4, '1350'], [-860, 5, '1789'], [860, -3, '1916'], [1090, 4, '???']].map(([x, r, c], i) => <g key={i} transform={`translate(${1280 + (x as number)} 215) rotate(${r})`}>
      <rect x={-95} y={-130} width={190} height={240} fill="#fbf7ec" stroke={INK} strokeWidth={4} /><rect x={-78} y={-113} width={156} height={160} fill={['#b8a27a', '#8fa0a8', '#a89a7a', '#7a8a6a'][i]} />
      <clipPath id={`bp${i}`}><rect x={-78} y={-113} width={156} height={160} /></clipPath><g clipPath={`url(#bp${i})`}><g transform="translate(0 0) scale(0.55)"><Bust fill="#4a3a28" /></g></g><text y={90} textAnchor="middle" fontFamily="Permanent Marker" fontSize={28} fill={INK}>{c}</text></g>)}</g>,
    <g key={4}><rect width={2560} height={423} fill="#08122b" />{Array.from({length: 60}, (_, i) => <circle key={i} cx={(i * 397) % 2560} cy={(i * 131) % 400} r={i % 4 === 0 ? 3 : 1.6} fill="#e8f2ff" opacity={0.6} />)}
      <g style={{filter: 'drop-shadow(0 0 8px #9cc8ff)'}} fill="none" stroke="#e8f2ff" strokeWidth={6} strokeDasharray="14 9">{[[-1000, 0.4], [-800, 2.2], [800, 1.4], [1000, 3.1]].map(([x, ph], i) =>
        <g key={i} transform={`translate(${1280 + x} 410) scale(0.42) ${x > 0 ? 'scale(-1 1)' : ''}`}><Figure ph={ph} gait="walk" color="#e8f2ff" /></g>)}</g></g>,
  ][v]}
  <g transform="translate(1280 190)"><Logo v={v} s={1.05} /></g>
</g>;

// ---------- channel thumbnail template (no episode content): "DU" + lives from other eras ----------
const BigT: React.FC<{x: number; y: number; size: number; c?: string; sw?: number; children: React.ReactNode; rot?: number}> = ({x, y, size, c = '#fff', sw = 14, children, rot = -3}) =>
  <text x={x} y={y} transform={`rotate(${rot} ${x} ${y})`} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={size} fill={c} stroke={INK} strokeWidth={sw} paintOrder="stroke">{children}</text>;
type HatK = 'crown' | 'top' | 'helmet' | 'cap';
const Hat: React.FC<{k: HatK; fill: string}> = ({k, fill}) => <g fill={fill}>{{
  crown: <path d="M-62 -105 L-62 -165 L-32 -130 L0 -175 L32 -130 L62 -165 L62 -105Z" />,
  top: <g><rect x={-80} y={-122} width={160} height={16} rx={6} /><rect x={-52} y={-205} width={104} height={90} rx={6} /></g>,
  helmet: <path d="M-78 -80 Q-78 -175 0 -178 Q78 -175 78 -80 L92 -78 L-92 -78Z" />,
  cap: <path d="M-70 -95 Q-60 -170 10 -165 Q70 -160 70 -100 L120 -92 L-70 -88Z" />,
}[k]}</g>;
const Person: React.FC<{hat?: HatK; fill: string; hatFill?: string; dash?: boolean; stroke?: string}> = ({hat, fill, hatFill, dash, stroke}) =>
  <g><Bust fill={fill} stroke={stroke} dash={dash} />{hat && <g stroke={stroke} strokeWidth={dash ? 7 : 0} strokeDasharray={dash ? '16 10' : undefined}><Hat k={hat} fill={hatFill ?? fill} /></g>}</g>;
const LIVES: [HatK, number][] = [['crown', 250], ['top', 470], ['helmet', 810], ['cap', 1030]];
export const Thumb: React.FC<{v: number}> = ({v}) => [
  <g key={0}><rect width={1280} height={720} fill="#0e1530" /><ellipse cx={640} cy={720} rx={520} ry={330} fill="url(#th0)" /><defs><radialGradient id="th0"><stop offset={0} stopColor="#ff9a3c" stopOpacity={0.6} /><stop offset={1} stopColor="#ff9a3c" stopOpacity={0} /></radialGradient></defs>
    {LIVES.map(([k, x]) => <g key={k} transform={`translate(${x} 560) scale(1.05)`} opacity={0.55}><Person hat={k} fill="#1c2750" /></g>)}
    <Rim><g transform="translate(640 560) scale(1.6)"><Person fill="#0b0812" /></g></Rim>
    <g transform="translate(640 400) rotate(-4)"><rect x={-75} y={-50} width={150} height={70} rx={8} fill="#fbf9f2" stroke={INK} strokeWidth={5} /><text y={8} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={50} fill={INK}>DU</text></g>
    <BigT x={640} y={140} size={120}>WER WÄRST DU?</BigT></g>,
  <g key={1}><rect width={1280} height={720} fill="url(#t1)" /><defs>{G('t1', '#5b2a86', '#ff8a3d')}</defs><circle cx={640} cy={600} r={230} fill="#ffe2a8" /><rect y={600} width={1280} height={120} fill="#1d1030" />
    {LIVES.map(([k, x]) => <g key={k} transform={`translate(${x} 640) scale(0.95)`}><Person hat={k} fill="#2a1640" /></g>)}
    <g transform="translate(640 640) scale(1.3)"><Person fill="#1d1030" /></g>
    <text x={640} y={140} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={104} fill="#fff" letterSpacing={12} style={{filter: 'drop-shadow(0 4px 10px rgba(0,0,0,.5))'}}>EIN LEBEN</text>
    <text x={640} y={215} textAnchor="middle" fontFamily="Oswald" fontWeight={500} fontSize={52} fill="#ffe2a8" letterSpacing={16}>DAS DEINS SEIN KÖNNTE</text></g>,
  <g key={2}><rect width={1280} height={720} fill="#0c2a2e" />
    {LIVES.map(([k, x]) => <g key={k} transform={`translate(${x} 640)`} opacity={0.75}><Person hat={k} fill="#3fd0c4" /></g>)}
    <g transform="translate(640 640) scale(1.4)"><g transform="translate(-6 0)"><Person fill="#ff3b5c" /></g><g transform="translate(6 0)"><Person fill="#3fd0c4" /></g><Person fill="#f6f1e4" /></g>
    <Lines w={1280} h={720} o={0.18} />{[150, 470].map((y) => <rect key={y} y={y} width={1280} height={14} fill="#fff" opacity={0.12} />)}
    <text x={60} y={90} fontFamily="Oswald" fontWeight={700} fontSize={60} fill="#fff">◀◀ REW</text><text x={1220} y={690} textAnchor="end" fontFamily="Oswald" fontWeight={600} fontSize={46} fill="#ff7a2f">18??</text>
    <RGB>{(c) => <text x={640} y={250} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={110} fill={c} transform="rotate(-3 640 250)">SPUL ZURÜCK</text>}</RGB></g>,
  <g key={3}><rect width={1280} height={720} fill="#e9dcc0" /><rect x={40} y={40} width={1200} height={640} fill="none" stroke="#6b5536" strokeWidth={3} strokeDasharray="6 8" />
    {([['crown', 250, -6, '1350'], ['top', 640, 3, '1889'], ['helmet', 1030, -4, '1916']] as [HatK, number, number, string][]).map(([k, x, r, c], i) => <g key={i} transform={`translate(${x} 410) rotate(${r})`}>
      <rect x={-165} y={-200} width={330} height={400} fill="#fbf7ec" stroke={INK} strokeWidth={5} /><rect x={-140} y={-175} width={280} height={280} fill={['#b8a27a', '#a89a7a', '#8fa0a8'][i]} />
      <clipPath id={`tc${i}`}><rect x={-140} y={-175} width={280} height={280} /></clipPath><g clipPath={`url(#tc${i})`}><g transform="translate(0 30) scale(0.95)"><Person hat={k} fill="#4a3a28" /></g></g>
      <text y={165} textAnchor="middle" fontFamily="Permanent Marker" fontSize={44} fill={INK}>{c}</text></g>)}
    <g transform="translate(640 420) rotate(-14)" opacity={0.93}><rect x={-170} y={-70} width={340} height={140} rx={12} fill="none" stroke="#c8262c" strokeWidth={14} /><text y={38} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={110} fill="#c8262c" letterSpacing={6}>DU?</text></g>
    <text x={640} y={140} textAnchor="middle" fontFamily="Lora" fontWeight={700} fontStyle="italic" fontSize={80} fill={INK}>Akte: Dein Leben</text></g>,
  <g key={4}><rect width={1280} height={720} fill="#08122b" />{Array.from({length: 40}, (_, i) => <circle key={i} cx={(i * 397) % 1280} cy={(i * 131) % 720} r={i % 4 === 0 ? 3 : 1.6} fill="#e8f2ff" opacity={0.5} />)}
    <circle cx={640} cy={640} r={330} fill="#1a3a7a" opacity={0.5} />
    {LIVES.map(([k, x]) => <g key={k} transform={`translate(${x} 640) scale(0.95)`} style={{filter: 'drop-shadow(0 0 8px #9cc8ff)'}}><Person hat={k} fill="rgba(200,225,255,0.1)" stroke="#e8f2ff" dash /></g>)}
    <g transform="translate(640 640) scale(1.35)" style={{filter: 'drop-shadow(0 0 10px #ffcf5a)'}}><Person fill="rgba(255,207,90,0.15)" stroke="#ffcf5a" dash /></g>
    <text x={640} y={565} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={90} fill="#ffcf5a">?</text>
    <BigT x={640} y={130} size={100} c="#e8f2ff" rot={0}>WAS WÄRE, WENN …</BigT><BigT x={640} y={205} size={50} c="#ffcf5a" rot={0} sw={10}>… DU JEMAND ANDERES WÄRST?</BigT></g>,
][v];

// ---------- mini chapter card 1920x1080 ----------
export const Chapter: React.FC<{v: number}> = ({v}) => {
  const t = THEMES[v];
  const bg = [<rect key={0} width={1920} height={1080} fill="#0e1530" />, <g key={1}><rect width={1920} height={1080} fill="url(#c1)" /><defs>{G('c1', '#5b2a86', '#ff8a3d')}</defs></g>,
    <g key={2}><rect width={1920} height={1080} fill="#0c2a2e" /><Lines w={1920} h={1080} o={0.2} /></g>, <rect key={3} width={1920} height={1080} fill="#e9dcc0" />, <rect key={4} width={1920} height={1080} fill="#08122b" />][v];
  const kap = ['KAPITEL I', 'KAPITEL I', '◀◀ KAPITEL I', 'Kapitel I', 'KAPITEL I'][v];
  return <g>{bg}
    <text x={960} y={470} textAnchor="middle" fontFamily={v === 3 ? 'Lora' : 'Oswald'} fontStyle={v === 3 ? 'italic' : 'normal'} fontWeight={600} fontSize={90} fill={v === 3 ? '#c8262c' : v === 0 ? '#ff9a3c' : v === 2 ? '#ff7a2f' : v === 4 ? '#ffcf5a' : '#ffe2a8'} letterSpacing={v === 1 ? 30 : 8}>{kap}</text>
    <text x={960} y={640} textAnchor="middle" fontFamily={v === 3 ? 'Lora' : 'Oswald'} fontWeight={700} fontSize={170} fill={v === 4 ? 'rgba(200,225,255,0.15)' : t.fg} stroke={v === 4 ? '#e8f2ff' : 'none'} strokeWidth={8} strokeDasharray={v === 4 ? '14 8' : undefined}>Die Geburt</text>
    {v === 0 && <rect x={760} y={690} width={400} height={8} fill="#ff9a3c" />}</g>;
};

// ---------- the board ----------
const Box: React.FC<{x: number; y: number; w: number; h: number; vb: string; label: string; c: string; children: React.ReactNode; round?: boolean}> = ({x, y, w, h, vb, label, c, children, round}) => <g>
  <svg x={x} y={y} width={w} height={h} viewBox={vb} preserveAspectRatio="xMidYMid slice">{children}</svg>
  {!round && <rect x={x} y={y} width={w} height={h} fill="none" stroke="rgba(0,0,0,.35)" strokeWidth={2} />}
  <text x={x} y={y + h + 30} fontFamily="Oswald" fontWeight={500} fontSize={22} letterSpacing={3} fill={c}>{label}</text></g>;

export const Board: React.FC<{v: number}> = ({v}) => {
  const t = THEMES[v], light = v === 3;
  const panel = light ? '#f6eedb' : 'rgba(255,255,255,0.06)';
  return <AbsoluteFill style={{background: t.bg}}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080"><SilDefs />
      <text x={60} y={66} fontFamily="Oswald" fontWeight={700} fontSize={34} letterSpacing={4} fill={t.fg}>{t.title}</text>
      <text x={1860} y={66} textAnchor="end" fontFamily="Oswald" fontWeight={500} fontSize={26} fill={t.sub}>nome: {t.name} (= “{t.pt}”) · {t.handle} · livre no YT</text>
      <Box x={60} y={92} w={1800} h={297} vb="0 0 2560 423" label="BANNER DO CANAL (área visível no computador)" c={t.sub}><Banner v={v} /></Box>
      <Box x={60} y={450} w={960} h={540} vb="0 0 1280 720" label="THUMBNAIL DO CANAL (trailer / molde, sem episódio)" c={t.sub}><Thumb v={v} /></Box>
      <Box x={1075} y={450} w={330} h={330} vb="-200 -200 400 400" label="AVATAR" c={t.sub} round><clipPath id={`avc${v}`}><circle r={200} /></clipPath><g clipPath={`url(#avc${v})`}><Avatar v={v} /></g></Box>
      {/* youtube row mock */}
      <rect x={1075} y={830} width={330} height={160} rx={14} fill={panel} />
      <svg x={1090} y={848} width={64} height={64} viewBox="-200 -200 400 400"><clipPath id={`avs${v}`}><circle r={200} /></clipPath><g clipPath={`url(#avs${v})`}><Avatar v={v} /></g></svg>
      <text x={1168} y={872} fontFamily="Oswald" fontWeight={600} fontSize={v === 1 || v === 3 ? 20 : 24} fill={t.fg}>{t.name}</text>
      <text x={1168} y={902} fontFamily="Oswald" fontWeight={500} fontSize={v === 3 ? 15 : 18} fill={t.sub}>{t.handle} · 12.400 Abos</text>
      <rect x={1090} y={930} width={150} height={42} rx={21} fill={light ? INK : '#fff'} /><text x={1165} y={959} textAnchor="middle" fontFamily="Oswald" fontWeight={600} fontSize={20} fill={light ? '#fff' : '#111'}>Abonnieren</text>
      <Box x={1460} y={450} w={400} h={225} vb="0 0 1920 1080" label="CARTÃO DE CAPÍTULO" c={t.sub}><Chapter v={v} /></Box>
      <text x={1460} y={748} fontFamily="Oswald" fontWeight={500} fontSize={22} letterSpacing={3} fill={t.sub}>PALETA</text>
      {t.pal.map(([c, n], i) => <g key={c} transform={`translate(${1490 + i * 82} 795)`}><circle r={30} fill={c} stroke={light ? INK : 'rgba(255,255,255,.5)'} strokeWidth={2} />
        <text y={56} textAnchor="middle" fontFamily="Oswald" fontWeight={500} fontSize={15} fill={t.sub}>{n}</text></g>)}
      <text x={1460} y={900} fontFamily="Oswald" fontWeight={500} fontSize={22} letterSpacing={3} fill={t.sub}>FONTES · MARCA D'ÁGUA</text>
      <text x={1460} y={934} fontFamily="Lora" fontStyle="italic" fontSize={22} fill={t.fg}>{t.fonts}</text>
      <rect x={1460} y={950} width={400} height={44} rx={8} fill={light ? '#3a3a3a' : '#2a2a2a'} /><text x={1660} y={980} textAnchor="middle" fontFamily="Oswald" fontWeight={500} fontSize={20} fill="rgba(255,255,255,.7)">● {t.handle}</text>
      <g transform="translate(1405 70)" />
    </svg>
  </AbsoluteFill>;
};
export const Identidade: React.FC<{v: number}> = ({v}) => <Board v={v} />;
