// Dassler v3 chapters: the approved v2 scenes re-cut with the camera-canal rules.
// FxCalm strips the old per-shot push/whip/flash (keeps the framing), ENTRY gives each cut its transition,
// MOVES adds the few sealed camera moves, PopSpeed makes names/labels land fast, and the chapter card is short (1.2 s, channel style).
import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import './fonts';
import {INK} from './art';
import {Dust, Vignette} from './sets';
import {FxCalm} from './Gancho2';
import {Cut, Entry, Move} from './GanchoCine';
import {FPS, PopSpeed, Svg, TopDark, useIn, Watermark} from './Video';
import {KAP as K1} from './Teil1v2';

type P = {d: number};
type Pt = [number, number];
type Mv = {z: Pt; c?: [Pt, Pt]};

// short chapter card in the channel identity (old paper, red "Kapitel", Lora): lands in 0.15 s, holds, hard cut
export const CardV3: React.FC<{n: string; title: string}> = ({n, title}) => { const a = useIn(0, 0.15), b = useIn(0.08, 0.25);
  return <AbsoluteFill style={{background: '#e9dcc0'}}><Svg>
    <rect x={60} y={60} width={1800} height={960} fill="none" stroke="#6b5536" strokeWidth={4} strokeDasharray="8 10" />
    <text x={960} y={470} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontWeight={700} fontSize={76} fill="#c8262c" opacity={a}>Kapitel {n}</text>
    <text x={960} y={640} textAnchor="middle" fontFamily="Lora" fontWeight={700} fontSize={190} fill={INK} opacity={b} transform={`translate(0 ${(1 - b) * 18})`}>{title}</text>
    <path d="M700 705 H1220" stroke="#6b5536" strokeWidth={3} strokeDasharray="4 8" opacity={b} />
  </Svg></AbsoluteFill>; };

export const ChapterV3: React.FC<{n: string; title: string; shots: [string, number, React.FC<P>][]; card: number; len: number; entry: Record<string, Entry>; moves?: Record<string, Mv>}> = ({n, title, shots, card, len, entry, moves = {}}) => {
  const shift = shots[1][1] - card;                    // v2 cut times minus the time saved on the card
  const list = shots.slice(1).map(([name, from, C]) => [name, Math.max(card, from - shift), C] as [string, number, React.FC<P>]);
  return <AbsoluteFill style={{background: '#000'}}>
    <Sequence name={`Kapitel ${n}`} durationInFrames={Math.round(card * FPS)}><CardV3 n={n} title={title} /></Sequence>
    <PopSpeed.Provider value={1.8}><FxCalm.Provider value={true}>
      {list.map(([name, from, C], i) => {
        const to = i + 1 < list.length ? list[i + 1][1] : len; const d = to - from; const m = moves[name];
        const body = <><C d={d} /><TopDark /><Dust n={18} /><Vignette /></>;
        return <Sequence key={name} name={name} from={Math.round(from * FPS)} durationInFrames={Math.round(to * FPS) - Math.round(from * FPS)}>
          <Cut e={entry[name] ?? {}} d={d}>{m ? <Move z={m.z} c={m.c} t={[0, d]}>{body}</Move> : body}</Cut><Watermark />
        </Sequence>;
      })}
    </FxCalm.Provider></PopSpeed.Provider>
  </AbsoluteFill>;
};

// ---------- Kapitel I ----------
// whip = new place/time (always forward); punch = same place, fast; flash only on the 2 turns (war, "sport"); plain cut otherwise
const E1: Record<string, Entry> = {
  'Stadt': {whip: 1}, 'Merk dir': {punch: true}, 'Familie': {whip: 1}, 'Vater': {whip: 1}, 'Adi': {punch: true}, 'Redet': {punch: true}, 'Lacht': {punch: true},
  'Bäcker': {whip: 1}, 'Teig': {punch: true}, 'Schuhe': {punch: true}, 'Krieg': {whip: 1, flash: true, shake: [0, 0.5, 16]}, 'Siebzehn': {punch: true},
  'Du schon': {punch: true}, 'Verrückt': {punch: true}, 'Waschküche': {whip: 1}, 'Werkbank': {punch: true}, 'Generator': {punch: true},
  'Nachts': {whip: 1}, 'Idee': {punch: true}, 'Sport': {flash: true},
};
// sealed moves only where the feeling asks: slow push on the quiet/emotional lines, pull out to reveal the laundry
const M1: Record<string, Mv> = {
  'Geburt': {z: [1, 1.06]}, 'Kopf': {z: [1, 1.08]}, 'Nie zurück': {z: [1, 1.06]}, 'Waschküche': {z: [1.15, 1]}, 'Nachts': {z: [1, 1.06]}, 'Sport': {z: [1, 1.08]},
};
export const TOTAL1V3 = 72.3;
export const Teil1v3: React.FC = () => <ChapterV3 n="I" title="Die Waschküche" shots={K1} card={1.18} len={TOTAL1V3} entry={E1} moves={M1} />;
