// Dassler v3 opening: the whole life as a rapid summary (Born in Lore style), then rewind to the crib.
// Built with the camera-canal rules: reused scenes keep only their framing (FxCalm), the cut transition comes from ENTRY.
import React from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import './fonts';
import {INK} from './art';
import {Dust, Vignette} from './sets';
import {Stadium} from './sets3';
import {FxCalm} from './Gancho2';
import {Cut, Entry, S2 as Pov, S5 as Berlin, S6 as CityMap, S7 as River, S9 as Rewind, S10 as Baby, S13 as Shadow, S14 as BigBro, S15 as RudolfName, S16 as Title} from './GanchoCine';
import {S28 as Workbench} from './Teil1v2';
import {S5 as FactorySign} from './Teil2v2';
import {S11 as Bombs, S15 as BunkerLine} from './Teil3v2';
import {S4 as Machines, S5 as Workers, S13 as Puma, S18 as Adidas} from './Teil4v2';
import {S21 as WorldCup} from './Teil5v2';
import {Shoe} from './sets2';
import {WorldMap} from './maps';
import {Move} from './GanchoCine';
import {Cemetery} from './Teil6v2';
import {Label} from './Gancho3';
import {FPS, Svg, TopDark, useIn, usePop, Watermark} from './Video';

type P = {d: number};

// 4 · four gold medals, one per beat
const Medals: React.FC<P> = () => { const m = [usePop(0.05, 10), usePop(0.3, 10), usePop(0.55, 10), usePop(0.8, 10)];
  return <Svg><Stadium t={0} banner={false} /><rect width={1920} height={1080} fill="#140e1a" opacity={0.55} />
    {m.map((p, i) => p > 0.01 && <g key={i} transform={`translate(${420 + i * 360} 560) scale(${p}) rotate(${(i - 1.5) * 4})`}>
      <path d="M-55 -260 L-20 -70 L20 -70 L55 -260" fill="#2c3e5c" stroke={INK} strokeWidth={6} />
      <circle r={110} fill="#e8b43a" stroke={INK} strokeWidth={8} /><circle r={78} fill="none" stroke="#b8862a" strokeWidth={6} />
      <text y={30} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={90} fill="#7a5418">{i + 1}</text></g>)}
  </Svg>; };

// 14 · world map, arcs grow from Herzogenaurach; slow push onto the shoe, no fade (the next cut is the held shot)
const World: React.FC<P> = ({d}) => { const k = useIn(0.05, d - 0.2);
  return <Move z={[1, 1.06]} c={[[1000, 500], [960, 560]]} t={[0, d]}><Svg><WorldMap k={k} /><rect width={1920} height={1080} fill="#000" opacity={0.2} />
    <Shoe x={960} y={660} s={1.8} kind="boot" stripes={3} /></Svg></Move>; };

const Unknown: React.FC<P> = ({d}) => <Workbench d={d} plain />;

// 16 · the graves, already as far apart as possible; names as big labels that land fast (0.1/0.3 s) and stay readable; slow pull out
const Graves: React.FC<P> = ({d}) => { const a = useIn(0.4, 0.8);
  return <Move z={[1.08, 1]} t={[0, d]}><Svg><Cemetery far={0.75} />
    <g opacity={a} stroke="#fff" strokeWidth={6} fill="none" style={{filter: 'drop-shadow(0 2px 3px rgba(0,0,0,.6))'}}><path d="M440 800 L1480 800" strokeDasharray="20 12" /><path d="M470 780 l-30 20 l30 20 M1450 780 l30 20 l-30 20" /></g>
    <Label text="ADI" x={310} y={430} tx={310} ty={640} at={0.1} size={44} /><Label text="RUDOLF" x={1610} y={430} tx={1610} ty={640} at={0.3} size={44} /></Svg></Move>; };

const SHOTS: [string, number, React.FC<P>, Entry][] = [
  ['Waschküche', 0, Pov, {}],
  ['Unbekannt', 1.99, Unknown, {punch: true}],
  ['Owens', 3.73, Berlin, {whip: 1}],
  ['Gold', 6.05, Medals, {punch: true}],
  ['Fabrik', 7.43, FactorySign, {whip: 1}],
  ['Krieg', 9.47, Bombs, {whip: 1, shake: [0, 0.5, 12]}],
  ['Bunker', 10.64, BunkerLine, {flash: true}],
  ['Maschinen', 13.76, Machines, {whip: 1}],
  ['Arbeiter', 15.22, Workers, {punch: true}],
  ['Stadt', 16.22, CityMap, {punch: true, shake: [0.9, 1.25, 16]}],
  ['PUMA', 17.45, Puma, {punch: true}],
  ['adidas', 18.93, Adidas, {punch: true}],
  ['Weltmeister', 20.6, WorldCup, {whip: 1}],
  ['Welt', 23.05, World, {punch: true}],
  ['Nie wieder', 24.56, River, {}],
  ['Friedhof', 27.26, Graves, {}],
  ['Zurück', 29.17, Rewind, {whiteOut: true}],
  ['Baby', 32.03, Baby, {whiteIn: true}],
  ['Wiege', 33.12, Shadow, {}],
  ['Bruder', 34.53, BigBro, {punch: true}],
  ['Rudolf', 35.75, RudolfName, {flash: true, shake: [0, 0.4, 16]}],
  ['Titel', 36.9, Title, {}],
];
export const TOTAL_G_V3 = 38.7;
export const GanchoV3: React.FC = () => (
  <AbsoluteFill style={{background: '#000'}}>
    <FxCalm.Provider value={true}>
      {SHOTS.map(([name, from, C, e], i) => {
        const to = i + 1 < SHOTS.length ? SHOTS[i + 1][1] : TOTAL_G_V3;
        return <Sequence key={name} name={name} from={Math.round(from * FPS)} durationInFrames={Math.round(to * FPS) - Math.round(from * FPS)}>
          <Cut e={e} d={to - from}><C d={to - from} />{name !== 'Titel' && <><TopDark /><Dust n={18} /><Vignette /></>}</Cut>{name !== 'Titel' && <Watermark />}
        </Sequence>;
      })}
    </FxCalm.Provider>
  </AbsoluteFill>
);
