// Characters and props, drawn in SVG in a flat comic style: clean dark outlines, flat colours, soft shading.
import React from 'react';
import {random, useCurrentFrame} from 'remotion';

export const INK = '#1f1a1d';
export const SW = 5; // outline width

export type Mouth = 'smile' | 'o' | 'flat' | 'frown' | 'yawn' | 'grin' | 'sing' | 'open';
export type Brow = 'calm' | 'angry' | 'sad' | 'up';

// ---------- faces ----------
const Eyes: React.FC<{x: number; y: number; gap: number; r: number; closed?: boolean; look?: number}> = ({x, y, gap, r, closed, look = 0}) => (
  <g>
    {[-1, 1].map((s) =>
      closed ? (
        <path key={s} d={`M${x + s * gap - r} ${y} q${r} ${r * 0.9} ${2 * r} 0`} fill="none" stroke={INK} strokeWidth={SW * 0.8} strokeLinecap="round" />
      ) : (
        <g key={s}>
          <ellipse cx={x + s * gap + look} cy={y} rx={r * 0.78} ry={r} fill={INK} />
          <circle cx={x + s * gap + look + r * 0.28} cy={y - r * 0.38} r={r * 0.3} fill="#fff" />
        </g>
      ),
    )}
  </g>
);

const Brows: React.FC<{x: number; y: number; gap: number; w: number; kind: Brow; thick?: number}> = ({x, y, gap, w, kind, thick = 6}) => {
  // inner end goes down for angry, up for sad
  const tilt = {calm: 0, angry: 0.35, sad: -0.3, up: 0}[kind] * w;
  const lift = kind === 'up' ? -8 : 0;
  return (
    <g stroke={INK} strokeWidth={thick} strokeLinecap="round">
      {[-1, 1].map((s) => (
        <line key={s} x1={x + s * (gap - w / 2)} y1={y + lift + tilt / 2} x2={x + s * (gap + w / 2)} y2={y + lift - tilt / 2} />
      ))}
    </g>
  );
};

const MouthShape: React.FC<{x: number; y: number; w: number; kind: Mouth}> = ({x, y, w, kind}) => {
  const p = {stroke: INK, strokeWidth: SW * 0.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  switch (kind) {
    case 'smile': return <path d={`M${x - w / 2} ${y} q${w / 2} ${w * 0.45} ${w} 0`} fill="none" {...p} />;
    case 'grin': return <path d={`M${x - w / 2} ${y - 2} q${w / 2} ${w * 0.7} ${w} 0 z`} fill="#7a2b2b" {...p} />;
    case 'flat': return <line x1={x - w * 0.35} y1={y + 4} x2={x + w * 0.35} y2={y + 4} {...p} />;
    case 'frown': return <path d={`M${x - w * 0.4} ${y + 8} q${w * 0.4} ${-w * 0.35} ${w * 0.8} 0`} fill="none" {...p} />;
    case 'o': return <ellipse cx={x} cy={y + 4} rx={w * 0.16} ry={w * 0.2} fill="#6e2a2a" {...p} />;
    case 'yawn': return <ellipse cx={x} cy={y + 6} rx={w * 0.22} ry={w * 0.32} fill="#6e2a2a" {...p} />;
    case 'sing': return <ellipse cx={x} cy={y + 6} rx={w * 0.25} ry={w * 0.22} fill="#6e2a2a" {...p} />;
    case 'open': return <path d={`M${x - w * 0.35} ${y} q${w * 0.35} ${w * 0.5} ${w * 0.7} 0 z`} fill="#6e2a2a" {...p} />;
  }
};

export type Face = {mouth?: Mouth; brow?: Brow; closed?: boolean; look?: number; blush?: boolean};


// ---------- life + light helpers ----------
const sid = (s: string) => s.replace(/[^a-zA-Z0-9_-]/g, '');
const SHADE = '#2a1838';
// light comes from the upper left: a soft shade on the right of a shape (side) or a crescent shadow (moon = lit circle)
const Shade: React.FC<{clip: React.ReactNode; box: [number, number, number, number]; moon?: [number, number, number]; op?: number}> = ({clip, box: [x, y, w, h], moon, op = 0.3}) => {
  const id = sid(React.useId());
  return (
    <g pointerEvents="none">
      <defs>
        <clipPath id={`c${id}`}>{clip}</clipPath>
        <linearGradient id={`g${id}`} x1={0} y1={0} x2={1} y2={0.25}>
          <stop offset={0.42} stopColor={SHADE} stopOpacity={0} /><stop offset={0.72} stopColor={SHADE} stopOpacity={op} />
        </linearGradient>
      </defs>
      {moon ? (
        <path clipPath={`url(#c${id})`} fill={SHADE} opacity={op} fillRule="evenodd"
          d={`M${x} ${y}h${w}v${h}h${-w}Z M${moon[0] - moon[2]} ${moon[1]} a${moon[2]} ${moon[2]} 0 1 0 ${2 * moon[2]} 0 a${moon[2]} ${moon[2]} 0 1 0 ${-2 * moon[2]} 0Z`} />
      ) : <rect x={x} y={y} width={w} height={h} fill={`url(#g${id})`} clipPath={`url(#c${id})`} />}
    </g>
  );
};
// breathing + auto blink, the same rhythm the reference's idle characters have
const useLife = (seed: number) => {
  const f = useCurrentFrame();
  const b = Math.sin((f / 30) * Math.PI * 2 * 0.33 + seed);
  const blink = (f + seed * 41) % 107 < 4;
  return {b, blink};
};
const Life: React.FC<{b: number; shadow: number; children: React.ReactNode}> = ({b, shadow, children}) => (
  <g>
    {shadow > 0 && <ellipse cx={0} cy={2} rx={shadow} ry={shadow * 0.16} fill="#000" opacity={0.28} />}
    <g transform={`scale(${1 - 0.004 * b} ${1 + 0.013 * b})`}>{children}</g>
  </g>
);

// ---------- the people ----------
const SKIN = '#e9b991', SKIN_SH = '#d39b74';

// a big-headed child figure (baby or kid), origin at feet centre
export const Kid: React.FC<{age: 'baby' | 'kid'; face?: Face; outfit?: string; night?: boolean; arms?: 'down' | 'keys' | 'up'}> = ({age, face = {}, outfit = '#5d6f8f', night, arms = 'down'}) => {
  const baby = age === 'baby';
  const hr = baby ? 92 : 98; // head radius
  const hy = baby ? -150 : -250; // head centre
  const shirt = night ? '#e9e4d6' : outfit;
  const {b, blink} = useLife(baby ? 1 : 2);
  return (
    <Life b={b} shadow={baby ? 0 : 80}><g strokeLinejoin="round">
      {!baby && (
        <g stroke={INK} strokeWidth={SW}>
          {/* legs */}
          <rect x={-38} y={-95} width={30} height={95} rx={10} fill={night ? '#e9e4d6' : '#3b3a45'} />
          <rect x={8} y={-95} width={30} height={95} rx={10} fill={night ? '#e9e4d6' : '#3b3a45'} />
          <ellipse cx={-25} cy={-4} rx={24} ry={12} fill="#2a2326" />
          <ellipse cx={25} cy={-4} rx={24} ry={12} fill="#2a2326" />
          {/* body */}
          <path d="M-62 -100 Q-66 -175 -40 -178 L40 -178 Q66 -175 62 -100 Z" fill={shirt} />
          {!night && <path d="M-10 -178 L0 -150 L10 -178" fill="#f3efe4" />}
          <Shade clip={<><path d="M-62 -100 Q-66 -175 -40 -178 L40 -178 Q66 -175 62 -100 Z" /><rect x={-38} y={-95} width={76} height={95} /></>} box={[-70, -180, 140, 180]} />
          {/* arms */}
          {arms === 'down' && (<>
            <path d="M-60 -168 Q-84 -130 -74 -96" fill="none" strokeWidth={26} stroke={INK} strokeLinecap="round" />
            <path d="M-60 -168 Q-84 -130 -74 -96" fill="none" strokeWidth={17} stroke={shirt} strokeLinecap="round" />
            <path d="M60 -168 Q84 -130 74 -96" fill="none" strokeWidth={26} stroke={INK} strokeLinecap="round" />
            <path d="M60 -168 Q84 -130 74 -96" fill="none" strokeWidth={17} stroke={shirt} strokeLinecap="round" />
            <circle cx={-74} cy={-92} r={13} fill={SKIN} /><circle cx={74} cy={-92} r={13} fill={SKIN} />
          </>)}
          {arms === 'keys' && (<>
            <path d="M-58 -165 Q-80 -120 -40 -112" fill="none" strokeWidth={26} stroke={INK} strokeLinecap="round" />
            <path d="M-58 -165 Q-80 -120 -40 -112" fill="none" strokeWidth={17} stroke={shirt} strokeLinecap="round" />
            <path d="M58 -165 Q80 -120 40 -112" fill="none" strokeWidth={26} stroke={INK} strokeLinecap="round" />
            <path d="M58 -165 Q80 -120 40 -112" fill="none" strokeWidth={17} stroke={shirt} strokeLinecap="round" />
          </>)}
        </g>
      )}
      {baby && (
        <g stroke={INK} strokeWidth={SW}>
          <path d="M-70 -40 Q-80 -95 -40 -100 L40 -100 Q80 -95 70 -40 Q0 -20 -70 -40Z" fill="#eee8da" />
          <circle cx={-62} cy={-58} r={15} fill={SKIN} /><circle cx={62} cy={-58} r={15} fill={SKIN} />
        </g>
      )}
      {/* head */}
      <g stroke={INK} strokeWidth={SW}>
        <ellipse cx={-hr} cy={hy + 8} rx={16} ry={20} fill={SKIN} />
        <ellipse cx={hr} cy={hy + 8} rx={16} ry={20} fill={SKIN} />
        <circle cx={0} cy={hy} r={hr} fill={SKIN} />
      </g>
      <Shade clip={<circle cx={0} cy={hy} r={hr} />} box={[-hr, hy - hr, 2 * hr, 2 * hr]} moon={[-hr * 0.24, hy - hr * 0.2, hr * 1.0]} op={0.26} />
      <path d={`M${-hr * 0.7} ${hy + hr * 0.55} Q0 ${hy + hr * 1.05} ${hr * 0.7} ${hy + hr * 0.55} Q0 ${hy + hr * 0.85} ${-hr * 0.7} ${hy + hr * 0.55}Z`} fill={SKIN_SH} opacity={0.5} />
      {/* hair */}
      {baby ? (
        <path d={`M-20 ${hy - hr + 4} q10 -26 22 -8 q8 -22 22 2`} fill="none" stroke={INK} strokeWidth={SW} strokeLinecap="round" />
      ) : (
        <path stroke={INK} strokeWidth={SW} fill="#3a2a22"
          d={`M${-hr - 6} ${hy + 10} Q${-hr - 10} ${hy - hr - 20} 0 ${hy - hr - 14} Q${hr + 14} ${hy - hr - 18} ${hr + 6} ${hy + 6}
              Q${hr - 6} ${hy - 30} ${hr * 0.5} ${hy - 48} L${hr * 0.38} ${hy - 30} L${hr * 0.2} ${hy - 52} L0 ${hy - 34} L${-hr * 0.25} ${hy - 55}
              L${-hr * 0.42} ${hy - 32} Q${-hr * 0.8} ${hy - 30} ${-hr - 6} ${hy + 10}Z`} />
      )}
      <Eyes x={0} y={hy + 8} gap={hr * 0.36} r={hr * 0.13} closed={face.closed || blink} look={face.look} />
      <Brows x={0} y={hy - hr * 0.2} gap={hr * 0.36} w={hr * 0.28} kind={face.brow || 'calm'} thick={5} />
      {(face.blush ?? true) && <><ellipse cx={-hr * 0.58} cy={hy + hr * 0.38} rx={14} ry={8} fill="#e88f7f" opacity={0.55} /><ellipse cx={hr * 0.58} cy={hy + hr * 0.38} rx={14} ry={8} fill="#e88f7f" opacity={0.55} /></>}
      <MouthShape x={0} y={hy + hr * 0.45} w={hr * 0.42} kind={face.mouth || 'smile'} />
    </g></Life>
  );
};

// an adult figure, origin at feet centre. who: mother | father | ludwig | singer
export type Who = 'mother' | 'father' | 'adi' | 'rudolf' | 'christoph' | 'kaethe' | 'friedl' | 'owens' | 'runner' | 'gi';
export type Outfit = 'shirt' | 'apron' | 'baker' | 'soldier' | 'suit' | 'athlete' | 'gi';
const MAN_TOP: Record<Outfit, string> = {shirt: '#7d8fa3', apron: '#7d8fa3', baker: '#f3efe6', soldier: '#6d7560', suit: '#34394f', athlete: '#f4f4f4', gi: '#7d7a50'};
export const Adult: React.FC<{who: Who; face?: Face; pose?: 'stand' | 'bottle' | 'sing' | 'point'; bust?: boolean; outfit?: Outfit}> = ({who, face = {}, pose = 'stand', outfit}) => {
  const hy = -470, hr = 82;
  const mom = who === 'mother' || who === 'kaethe' || who === 'friedl';
  const man = who === 'adi' || who === 'rudolf' || who === 'christoph' || who === 'owens' || who === 'runner' || who === 'gi';
  const of: Outfit = outfit ?? (who === 'gi' ? 'gi' : who === 'rudolf' ? 'suit' : who === 'owens' || who === 'runner' ? 'athlete' : 'shirt');
  const sk = who === 'owens' ? '#8a5a3c' : SKIN;
  const coat = who === 'kaethe' ? '#7a3a4a' : who === 'friedl' ? '#3d5878' : mom ? '#4f6b55' : of === 'athlete' ? sk : man ? (who === 'christoph' && of === 'shirt' ? '#e8e2d2' : MAN_TOP[of]) : '#2d3b63';
  const trim = mom ? '#3e5544' : '#c9a24a';
  const {b, blink} = useLife({mother: 3, father: 4, adi: 5, rudolf: 6, christoph: 7, kaethe: 8, owens: 9, runner: 10, friedl: 11, gi: 12}[who]);
  return (
    <Life b={b} shadow={120}><g strokeLinejoin="round">
      <g stroke={INK} strokeWidth={SW}>
        {man ? (
          <>
            <rect x={-48} y={-160} width={40} height={160} rx={8} fill={of === 'athlete' ? sk : of === 'soldier' ? '#5d6450' : of === 'gi' ? '#6b6844' : of === 'baker' ? '#d9d2c2' : '#3b3a45'} />
            <rect x={8} y={-160} width={40} height={160} rx={8} fill={of === 'athlete' ? sk : of === 'soldier' ? '#5d6450' : of === 'gi' ? '#6b6844' : of === 'baker' ? '#d9d2c2' : '#3b3a45'} />
            {of === 'athlete' && <path d="M-56 -170 L56 -170 L56 -90 L6 -90 L0 -110 L-6 -90 L-56 -90Z" fill={who === 'owens' ? '#2a3a6a' : '#1f1f24'} />}
            <ellipse cx={-30} cy={-6} rx={30} ry={13} fill="#1d1a1d" /><ellipse cx={30} cy={-6} rx={30} ry={13} fill="#1d1a1d" />
            <path d="M-88 -150 Q-100 -300 -70 -372 L70 -372 Q100 -300 88 -150Z" fill={coat} />
            {of === 'athlete' && <><path d="M-64 -150 Q-74 -300 -50 -372 L-26 -372 Q0 -330 26 -372 L50 -372 Q74 -300 64 -150Z" fill="#f6f6f2" /><text x={0} y={-250} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={44} fill={who === 'owens' ? '#2a3a6a' : '#a3262c'} stroke="none">{who === 'owens' ? 'USA' : '7'}</text></>}
            {of === 'suit' && <><path d="M-34 -372 L0 -300 L34 -372Z" fill="#f4f0e6" /><path d="M-8 -350 L8 -350 L12 -280 L0 -262 L-12 -280Z" fill="#a8323a" strokeWidth={3} /><path d="M-34 -372 L0 -290 L-60 -200" fill="none" strokeWidth={4} /><path d="M34 -372 L0 -290 L60 -200" fill="none" strokeWidth={4} /></>}
            {of === 'gi' && <><rect x={-88} y={-200} width={176} height={16} fill="#b9a979" /><rect x={-66} y={-340} width={40} height={36} fill="#6b6844" /><rect x={26} y={-340} width={40} height={36} fill="#6b6844" /></>}
            {of === 'soldier' && <><rect x={-88} y={-200} width={176} height={18} fill="#3b2f25" />{[0, 1, 2, 3].map((i) => <circle key={i} cx={0} cy={-350 + i * 40} r={5} fill="#b9ab7a" />)}<path d="M-30 -372 L0 -350 L30 -372" fill="none" strokeWidth={4} /></>}
            {who === 'christoph' && of === 'shirt' && <path d="M-70 -360 L-30 -360 L-10 -170 L-84 -170 Q-96 -280 -70 -360Z M70 -360 L30 -360 L10 -170 L84 -170 Q96 -280 70 -360Z" fill="#5a4a3a" />}
            {(of === 'apron' || of === 'baker') && <path d="M-56 -320 L56 -320 L70 -80 L-70 -80Z" fill={of === 'baker' ? '#ffffff' : '#8a5a3a'} />}
            {of !== 'suit' && of !== 'soldier' && of !== 'athlete' && of !== 'gi' && <path d="M-26 -372 L0 -346 L26 -372" fill="none" strokeWidth={4} />}
          </>
        ) : mom ? (
          <>
            <path d="M-110 0 Q-100 -200 -72 -330 L72 -330 Q100 -200 110 0Z" fill={coat} />
            <path d="M-60 -10 Q-56 -180 -44 -300 L44 -300 Q56 -180 60 -10Z" fill="#efe9dc" />
            <path d="M-72 -330 Q0 -300 72 -330 L66 -372 L-66 -372Z" fill={coat} />
            <path d="M-46 -372 L0 -338 L46 -372" fill="#efe9dc" />
          </>
        ) : (
          <>
            <rect x={-48} y={-150} width={40} height={150} rx={8} fill="#e9e1cf" />
            <rect x={8} y={-150} width={40} height={150} rx={8} fill="#e9e1cf" />
            <ellipse cx={-30} cy={-6} rx={30} ry={13} fill="#1d1a1d" /><ellipse cx={30} cy={-6} rx={30} ry={13} fill="#1d1a1d" />
            <path d="M-92 -120 Q-104 -300 -70 -372 L70 -372 Q104 -300 92 -120 L40 -150 L0 -130 L-40 -150Z" fill={coat} />
            <path d="M-70 -372 L-40 -150" fill="none" stroke={trim} strokeWidth={7} />
            <path d="M70 -372 L40 -150" fill="none" stroke={trim} strokeWidth={7} />
            <path d="M-34 -372 L0 -310 L34 -372Z" fill="#f4f0e6" />
            <path d="M-20 -350 q20 30 40 0 q-6 26 -20 40 q-14 -14 -20 -40" fill="#f4f0e6" />
            {[0, 1, 2].map((i) => <circle key={i} cx={-52} cy={-300 + i * 50} r={6} fill={trim} />)}
          </>
        )}
        <Shade clip={man ? <path d="M-88 -150 Q-100 -300 -70 -372 L70 -372 Q100 -300 88 -150Z M-48 -160 L48 -160 L48 0 L-48 0Z" /> : mom ? <path d="M-110 0 Q-100 -200 -72 -330 L72 -330 Q100 -200 110 0Z M-72 -330 L66 -372 L-66 -372Z" /> : <><path d="M-92 -120 Q-104 -300 -70 -372 L70 -372 Q104 -300 92 -120 L40 -150 L0 -130 L-40 -150Z" /><rect x={-48} y={-150} width={96} height={150} /></>} box={[-115, -380, 230, 380]} op={0.34} />
        {/* arms */}
        {pose === 'bottle' ? (
          <>
            <path d="M-80 -350 Q-120 -260 -96 -190" fill="none" strokeWidth={42} stroke={INK} strokeLinecap="round" />
            <path d="M-80 -350 Q-120 -260 -96 -190" fill="none" strokeWidth={32} stroke={coat} strokeLinecap="round" />
            <circle cx={-96} cy={-184} r={18} fill={sk} />
            <path d="M80 -350 Q140 -300 120 -380" fill="none" strokeWidth={42} stroke={INK} strokeLinecap="round" />
            <path d="M80 -350 Q140 -300 120 -380" fill="none" strokeWidth={32} stroke={coat} strokeLinecap="round" />
            <g transform="translate(120 -392) rotate(-25)">
              <rect x={-16} y={-70} width={32} height={78} rx={10} fill="#3f6b3a" />
              <rect x={-7} y={-100} width={14} height={34} rx={4} fill="#3f6b3a" />
              <rect x={-12} y={-50} width={24} height={26} fill="#e8dcb8" strokeWidth={3} />
            </g>
            <circle cx={120} cy={-382} r={18} fill={sk} />
          </>
        ) : pose === 'sing' ? (
          <>
            <path d="M-80 -350 Q-130 -300 -110 -250" fill="none" strokeWidth={42} stroke={INK} strokeLinecap="round" />
            <path d="M-80 -350 Q-130 -300 -110 -250" fill="none" strokeWidth={32} stroke={coat} strokeLinecap="round" />
            <path d="M80 -350 Q130 -300 110 -250" fill="none" strokeWidth={42} stroke={INK} strokeLinecap="round" />
            <path d="M80 -350 Q130 -300 110 -250" fill="none" strokeWidth={32} stroke={coat} strokeLinecap="round" />
            <rect x={-120} y={-300} width={240} height={110} rx={4} fill="#f2ead3" transform="rotate(-4)" />
            {[0, 1, 2, 3].map((i) => <line key={i} x1={-100} x2={100} y1={-282 + i * 22} y2={-290 + i * 22} strokeWidth={2} />)}
            <circle cx={-112} cy={-246} r={18} fill={sk} /><circle cx={112} cy={-246} r={18} fill={sk} />
          </>
        ) : (
          <>
            <path d="M-80 -350 Q-112 -250 -100 -170" fill="none" strokeWidth={42} stroke={INK} strokeLinecap="round" />
            <path d="M-80 -350 Q-112 -250 -100 -170" fill="none" strokeWidth={32} stroke={coat} strokeLinecap="round" />
            <path d="M80 -350 Q112 -250 100 -170" fill="none" strokeWidth={42} stroke={INK} strokeLinecap="round" />
            <path d="M80 -350 Q112 -250 100 -170" fill="none" strokeWidth={32} stroke={coat} strokeLinecap="round" />
            <circle cx={-100} cy={-164} r={18} fill={sk} /><circle cx={100} cy={-164} r={18} fill={sk} />
          </>
        )}
        {/* neck + head */}
        <rect x={-24} y={-402} width={48} height={40} fill={sk} />
        <ellipse cx={0} cy={hy} rx={hr * 0.9} ry={hr} fill={sk} />
        <ellipse cx={-hr * 0.9} cy={hy + 10} rx={13} ry={20} fill={sk} />
        <ellipse cx={hr * 0.9} cy={hy + 10} rx={13} ry={20} fill={sk} />
      </g>
      <Shade clip={<ellipse cx={0} cy={hy} rx={hr * 0.9} ry={hr} />} box={[-hr, hy - hr, 2 * hr, 2 * hr]} moon={[-hr * 0.24, hy - hr * 0.2, hr * 0.98]} op={0.26} />
      {/* hair / wig / cap */}
      {man ? (
        <g stroke={INK} strokeWidth={SW}>
          {of === 'gi' ? (
            <><path d={`M${-hr * 1.12} ${hy - 6} Q${-hr * 1.15} ${hy - hr * 1.35} 0 ${hy - hr * 1.32} Q${hr * 1.15} ${hy - hr * 1.35} ${hr * 1.12} ${hy - 6} Z`} fill="#5f6440" /><path d={`M${-hr * 1.25} ${hy - 2} L${hr * 1.25} ${hy - 2}`} strokeWidth={9} strokeLinecap="round" /></>
          ) : of === 'soldier' ? (
            <path d={`M${-hr * 1.15} ${hy - 4} Q${-hr * 1.05} ${hy - hr * 1.25} 0 ${hy - hr * 1.2} Q${hr * 1.05} ${hy - hr * 1.25} ${hr * 1.15} ${hy - 4} L${hr * 1.3} ${hy + 10} L${hr * 0.8} ${hy - 22} L${-hr * 0.8} ${hy - 22} L${-hr * 1.3} ${hy + 10}Z`} fill="#5d6450" />
          ) : (
            <path d={`M${-hr * 0.92} ${hy + 4} Q${-hr * 0.98} ${hy - hr * 1.1} 0 ${hy - hr * 1.06} Q${hr * 0.98} ${hy - hr * 1.1} ${hr * 0.92} ${hy + 4} Q${hr * 0.8} ${hy - 40} ${hr * 0.15} ${hy - 56} Q${-hr * 0.2} ${hy - 44} ${-hr * 0.35} ${hy - 60} Q${-hr * 0.7} ${hy - 50} ${-hr * 0.92} ${hy + 4}Z`}
              fill={who === 'rudolf' ? '#6a4a2e' : who === 'christoph' ? '#5a4a40' : who === 'owens' ? '#1d1a1d' : who === 'runner' ? '#d9b45a' : '#2e2420'} />
          )}
          {of === 'baker' && <path d={`M${-hr * 0.8} ${hy - hr * 0.75} Q${-hr * 1.1} ${hy - hr * 1.7} ${-hr * 0.3} ${hy - hr * 1.55} Q0 ${hy - hr * 2} ${hr * 0.3} ${hy - hr * 1.55} Q${hr * 1.1} ${hy - hr * 1.7} ${hr * 0.8} ${hy - hr * 0.75}Z`} fill="#ffffff" />}
          {who === 'christoph' && of !== 'soldier' && <path d={`M${-hr * 1.0} ${hy - hr * 0.55} Q0 ${hy - hr * 1.5} ${hr * 1.0} ${hy - hr * 0.55} L${hr * 1.25} ${hy - hr * 0.45} Q0 ${hy - hr * 0.75} ${-hr * 1.0} ${hy - hr * 0.55}Z`} fill="#4a4038" />}
        </g>
      ) : mom ? (
        <g stroke={INK} strokeWidth={SW}>
          <path d={`M${-hr * 0.95} ${hy + 20} Q${-hr} ${hy - hr * 0.9} 0 ${hy - hr * 0.95} Q${hr} ${hy - hr * 0.9} ${hr * 0.95} ${hy + 20} Q${hr * 0.6} ${hy - 40} 0 ${hy - 50} Q${-hr * 0.6} ${hy - 40} ${-hr * 0.95} ${hy + 20}Z`} fill={who === 'kaethe' ? '#a8743a' : who === 'friedl' ? '#2e2420' : '#5a3b2c'} />
          {who === 'friedl' ? <><circle cx={-hr * 0.98} cy={hy + 6} r={26} fill="#2e2420" /><circle cx={hr * 0.98} cy={hy + 6} r={26} fill="#2e2420" /></> : who === 'kaethe' ? <circle cx={0} cy={hy - hr * 1.05} r={30} fill="#a8743a" /> : <path d={`M${-hr * 1.1} ${hy - 20} Q0 ${hy - hr * 1.6} ${hr * 1.1} ${hy - 20} Q${hr * 0.8} ${hy - hr * 0.9} 0 ${hy - hr * 0.98} Q${-hr * 0.8} ${hy - hr * 0.9} ${-hr * 1.1} ${hy - 20}Z`} fill="#f6f2e8" />}
        </g>
      ) : (
        <g stroke={INK} strokeWidth={SW}>
          <path d={`M${-hr * 0.92} ${hy + 4} Q${-hr * 0.95} ${hy - hr * 1.05} 0 ${hy - hr * 1.02} Q${hr * 0.95} ${hy - hr * 1.05} ${hr * 0.92} ${hy + 4} Q${hr * 0.5} ${hy - 52} 0 ${hy - 56} Q${-hr * 0.5} ${hy - 52} ${-hr * 0.92} ${hy + 4}Z`} fill="#dcd8d0" />
          {[-1, 1].map((s) => <g key={s}>
            <ellipse cx={s * hr * 1.02} cy={hy - 6} rx={22} ry={15} fill="#dcd8d0" />
            <ellipse cx={s * hr * 1.02} cy={hy + 22} rx={22} ry={15} fill="#dcd8d0" />
          </g>)}
        </g>
      )}
      <Eyes x={0} y={hy + 4} gap={hr * 0.36} r={hr * 0.1} closed={face.closed || blink} look={face.look} />
      <Brows x={0} y={hy - hr * 0.22} gap={hr * 0.36} w={hr * 0.32} kind={face.brow || 'calm'} thick={mom ? 4 : 7} />
      <path d={`M0 ${hy + 6} q-8 24 4 30`} fill="none" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
      {who === 'father' && <ellipse cx={4} cy={hy + 32} rx={12} ry={9} fill="#d9655a" opacity={0.75} />}
      {who === 'christoph' && <path d={`M-40 ${hy + 40} Q-20 ${hy + 26} 0 ${hy + 36} Q20 ${hy + 26} 40 ${hy + 40} Q20 ${hy + 50} 0 ${hy + 42} Q-20 ${hy + 50} -40 ${hy + 40}Z`} fill="#4a3a30" stroke={INK} strokeWidth={3} />}
      {who === 'rudolf' && <path d={`M-22 ${hy + 38} Q0 ${hy + 30} 22 ${hy + 38}`} fill="none" stroke="#5a3e26" strokeWidth={6} strokeLinecap="round" />}
      {who === 'father' && <><ellipse cx={-hr * 0.52} cy={hy + 34} rx={15} ry={9} fill="#d9655a" opacity={0.45} /><ellipse cx={hr * 0.52} cy={hy + 34} rx={15} ry={9} fill="#d9655a" opacity={0.45} /></>}
      {(mom || man) && <><ellipse cx={-hr * 0.52} cy={hy + 34} rx={13} ry={7} fill="#e88f7f" opacity={0.4} /><ellipse cx={hr * 0.52} cy={hy + 34} rx={13} ry={7} fill="#e88f7f" opacity={0.4} /></>}
      <MouthShape x={0} y={hy + 50} w={hr * 0.55} kind={face.mouth || 'smile'} />
    </g></Life>
  );
};

// adult Ludwig, a big bust portrait for the hook (wild hair, red scarf), centred at shoulders
export const LudwigBust: React.FC<{face?: Face}> = ({face = {}}) => {
  const hy = -330, hr = 150;
  const strands = Array.from({length: 26}, (_, i) => {
    const a = Math.PI * (0.95 + (i / 25) * 1.1), r1 = hr * (1.0 + random('h' + i) * 0.35);
    return `L${Math.cos(a) * r1} ${hy + Math.sin(a) * r1 * 0.95}`;
  }).join(' ');
  return (
    <g strokeLinejoin="round" stroke={INK} strokeWidth={SW * 1.3}>
      <path d="M-330 120 Q-320 -90 -150 -150 L150 -150 Q320 -90 330 120Z" fill="#2c3a2f" />
      <path d="M-150 -150 L-60 60 L0 -40 L60 60 L150 -150Z" fill="#253128" />
      <path d="M-70 -175 Q0 -110 70 -175 L60 -100 Q0 -60 -60 -100Z" fill="#b8312b" />
      <path d="M-20 -110 q-30 60 -10 120 q20 -40 30 -120z" fill="#a22a25" />
      <rect x={-50} y={-220} width={100} height={60} fill={SKIN} />
      <path d={`M${-hr * 1.05} ${hy + 60} ${strands} L${hr * 1.05} ${hy + 60} Q${hr * 1.3} ${hy + 160} ${hr * 0.95} ${hy + 200} L${-hr * 0.95} ${hy + 200} Q${-hr * 1.3} ${hy + 160} ${-hr * 1.05} ${hy + 60}Z`} fill="#3b2f2c" />
      <ellipse cx={0} cy={hy + 20} rx={hr * 0.78} ry={hr * 0.92} fill={SKIN} />
      <ellipse cx={-hr * 0.78} cy={hy + 30} rx={20} ry={32} fill={SKIN} />
      <path d={`M${-hr * 0.8} ${hy - 30} Q${-hr * 0.5} ${hy - hr * 0.9} 0 ${hy - hr * 0.75} Q${hr * 0.4} ${hy - hr * 0.95} ${hr * 0.82} ${hy - 20} L${hr * 0.5} ${hy - 70} L${hr * 0.3} ${hy - 40} L${hr * 0.1} ${hy - 80} L${-hr * 0.15} ${hy - 45} L${-hr * 0.4} ${hy - 75} Z`} fill="#3b2f2c" />
      <path d={`M${-hr * 0.55} ${hy + hr * 0.55} Q0 ${hy + hr * 1.05} ${hr * 0.55} ${hy + hr * 0.55}`} fill="none" stroke={SKIN_SH} strokeWidth={14} opacity={0.6} />
      <g stroke="none">
        <Eyes x={0} y={hy + 10} gap={hr * 0.32} r={hr * 0.075} closed={face.closed} look={face.look} />
      </g>
      <Brows x={0} y={hy - hr * 0.16} gap={hr * 0.33} w={hr * 0.36} kind={face.brow || 'angry'} thick={12} />
      <path d={`M0 ${hy + 20} q-14 40 6 50`} fill="none" strokeWidth={5} strokeLinecap="round" />
      <MouthShape x={0} y={hy + 100} w={hr * 0.45} kind={face.mouth || 'flat'} />
    </g>
  );
};

// ---------- labels and props ----------
export const Tag: React.FC<{text: string; x: number; y: number; scale?: number; size?: number}> = ({text, x, y, scale = 1, size = 30}) => {
  const w = text.length * size * 0.62 + 34;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={`M${-w / 2} ${-size * 0.9} h${w} v${size * 1.3} h${-w / 2 + 12} l-12 14 l-12 -14 h${-w / 2 + 12} z`} fill="#fbfaf6" stroke={INK} strokeWidth={4} />
      <text x={0} y={size * 0.08} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={size} fill={INK}>{text}</text>
    </g>
  );
};

export const Place: React.FC<{text: string; x?: number; y?: number; size?: number}> = ({text, x = 1880, y = 60, size = 24}) => {
  const w = text.length * size * 0.66 + 40;
  return (
    <g transform={`translate(${x - w} ${y})`}>
      <rect width={w} height={size * 1.7} rx={6} fill="#1d1b20" stroke="#f3efe6" strokeWidth={2} opacity={0.92} />
      <text x={w / 2} y={size * 1.18} textAnchor="middle" fontFamily="Oswald" fontWeight={600} fontSize={size} letterSpacing={2} fill="#f3efe6">{text}</text>
    </g>
  );
};

export const Bubble: React.FC<{text: string; x: number; y: number; w: number; tail: [number, number]; scale?: number}> = ({text, x, y, w, tail, scale = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d={`M${tail[0]} ${tail[1]} L-30 30 L30 30Z`} fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-w / 2} y={-55} width={w} height={95} rx={46} fill="#fff" stroke={INK} strokeWidth={5} />
    <rect x={-34} y={20} width={68} height={20} fill="#fff" />
    <text x={0} y={6} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={40} fill={INK}>{text}</text>
  </g>
);

// worn rubber-stamp look: rough edges + ink gaps (wrap any red stamp in <InkStamp>)
export const InkStamp: React.FC<{children: React.ReactNode; seed?: number}> = ({children, seed = 3}) => {
  const id = 'ink' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <g>
      <defs>
        <filter id={id} x="-20%" y="-30%" width="140%" height="160%">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves={2} seed={seed} result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale={5} xChannelSelector="R" yChannelSelector="G" result="rough" />
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves={2} seed={seed + 11} result="speck" />
          <feColorMatrix in="speck" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3.2 2.8" result="holes" />
          <feComposite in="rough" in2="holes" operator="in" />
        </filter>
      </defs>
      <g filter={`url(#${id})`}>{children}</g>
    </g>
  );
};
export const Stamp: React.FC<{text: string; x: number; y: number; scale: number; rot?: number; color?: string; size?: number}> = ({text, x, y, scale, rot = -8, color = '#c8262c', size = 64}) => {
  const w = text.length * size * 0.66 + 50;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`} opacity={scale > 0 ? 0.92 : 0}>
      <InkStamp seed={text.length}>
        <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.6} rx={14} fill="none" stroke={color} strokeWidth={9} />
        <rect x={-w / 2 + 12} y={-size * 0.85 + 12} width={w - 24} height={size * 1.6 - 24} rx={8} fill="none" stroke={color} strokeWidth={3} />
        <text x={0} y={size * 0.34} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={size} letterSpacing={6} fill={color}>{text}</text>
      </InkStamp>
    </g>
  );
};

export const Pin: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={4} cy={10} rx={16} ry={7} fill="#000" opacity={0.25} />
    <circle r={17} fill="#c8262c" stroke={INK} strokeWidth={4} />
    <circle cx={-5} cy={-5} r={5} fill="#f08a84" />
  </g>
);
