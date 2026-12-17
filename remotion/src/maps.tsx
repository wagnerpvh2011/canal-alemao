// Real-outline maps (Natural Earth via world-atlas, public domain) drawn in an old-paper style.
import React from 'react';
import {geoMercator, geoNaturalEarth1, geoPath, geoGraticule10, GeoProjection} from 'd3-geo';
import {feature} from 'topojson-client';
import land50 from 'world-atlas/land-50m.json';
import land110 from 'world-atlas/land-110m.json';
import {random} from 'remotion';
import {INK} from './art';
import {Shoe} from './sets2';

/* eslint-disable @typescript-eslint/no-explicit-any */
const LAND50 = feature(land50 as any, (land50 as any).objects.land) as any;
const LAND110 = feature(land110 as any, (land110 as any).objects.land) as any;
type LL = [number, number]; // [lon, lat]

const Paper: React.FC<{id: string}> = ({id}) => <>
  <defs><radialGradient id={id} cx="50%" cy="50%" r="75%"><stop offset={0} stopColor="#efe3c0" /><stop offset={0.7} stopColor="#e2d2a4" /><stop offset={1} stopColor="#b89e6a" /></radialGradient>
    <pattern id={`${id}sea`} width={18} height={18} patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><line x1={0} y1={0} x2={0} y2={18} stroke="#8aa7ae" strokeWidth={2} opacity={0.5} /></pattern></defs>
</>;
const Frame: React.FC<{title: string; sub: string}> = ({title, sub}) => <>
  <rect x={24} y={24} width={1872} height={1032} fill="none" stroke="#4a3624" strokeWidth={8} />
  <rect x={40} y={40} width={1840} height={1000} fill="none" stroke="#4a3624" strokeWidth={2} />
  <g transform="translate(300 120)"><rect x={-230} y={-58} width={460} height={104} rx={8} fill="#efe3c0" stroke="#4a3624" strokeWidth={4} />
    <text y={0} textAnchor="middle" fontFamily="Pirata One" fontSize={52} fill="#3a2a1a">{title}</text><text y={34} textAnchor="middle" fontFamily="Lora" fontStyle="italic" fontSize={22} fill="#5a4a36">{sub}</text></g>
  <g transform="translate(1760 940)" stroke="#4a3624" strokeWidth={3}><circle r={70} fill="#efe3c0" /><path d="M0 -90 L14 0 L0 90 L-14 0Z" fill="#a3262c" /><path d="M-90 0 L0 14 L90 0 L0 -14Z" fill="#4a3624" /><text y={-100} textAnchor="middle" fontFamily="Lora" fontWeight={700} fontSize={30} fill="#4a3624" stroke="none">N</text></g>
</>;

// ---------- central Europe, 1920s (no political borders drawn) ----------
const euroProj = (): GeoProjection => geoMercator().center([10.4, 51.0]).scale(5200).translate([960, 560]);
const RIVERS: Record<string, LL[]> = {
  Rhein: [[7.59, 47.56], [7.75, 48.58], [8.47, 49.49], [8.27, 50.0], [7.6, 50.36], [6.96, 50.94], [6.78, 51.23], [6.76, 51.43], [5.86, 51.84], [4.48, 51.92]],
  Main: [[11.9, 50.1], [10.89, 49.89], [10.2, 50.05], [9.95, 49.79], [9.6, 50.0], [9.15, 49.97], [8.68, 50.11], [8.27, 50.0]],
  Elbe: [[15.0, 50.3], [14.1, 50.7], [13.74, 51.05], [12.6, 51.87], [11.63, 52.13], [11.9, 52.6], [11.0, 53.2], [9.99, 53.55], [8.7, 53.87]],
  Donau: [[8.5, 47.95], [9.99, 48.4], [11.4, 48.75], [12.1, 49.01], [13.43, 48.57], [14.3, 48.3], [16.37, 48.21], [17.1, 48.15]],
  Weser: [[9.65, 51.4], [9.36, 52.1], [9.0, 52.6], [8.8, 53.08], [8.5, 53.55]],
  Oder: [[17.9, 50.0], [17.0, 51.1], [15.5, 51.9], [14.6, 52.6], [14.3, 53.4]],
};
export const CITIES: Record<string, LL> = {
  Herzogenaurach: [10.88, 49.57], Nürnberg: [11.08, 49.45], München: [11.58, 48.14], Berlin: [13.4, 52.52], Hamburg: [9.99, 53.55], Köln: [6.96, 50.94],
  Frankfurt: [8.68, 50.11], Leipzig: [12.37, 51.34], Dresden: [13.74, 51.05], Stuttgart: [9.18, 48.78], Pirmasens: [7.6, 49.2], Wien: [16.37, 48.21], Prag: [14.42, 50.08],
};
export const EuropeMap: React.FC<{show?: string[]; children?: (p: (ll: LL) => [number, number]) => React.ReactNode}> = ({show = Object.keys(CITIES), children}) => {
  const proj = euroProj(); const path = geoPath(proj);
  const P = (ll: LL) => proj(ll) as [number, number];
  const alps = Array.from({length: 26}, (_, i) => P([7 + random(`al${i}`) * 9, 46.6 + random(`am${i}`) * 0.9]));
  const forest = Array.from({length: 140}, (_, i) => P([6 + random(`fx${i}`) * 12, 47.6 + random(`fy${i}`) * 6]));
  return (
    <g>
      <Paper id="eu" />
      <rect width={1920} height={1080} fill="#c9d5cf" /><rect width={1920} height={1080} fill="url(#eusea)" />
      <path d={path(LAND50) ?? ''} fill="#7c6a4c" opacity={0.25} transform="translate(6 8)" />
      <path d={path(LAND50) ?? ''} fill="url(#eu)" stroke="#4a3624" strokeWidth={4} />
      <path d={path(LAND50) ?? ''} fill="none" stroke="#6a8a92" strokeWidth={14} opacity={0.18} />
      {forest.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7} fill="#6f8a4a" opacity={0.45} />)}
      {alps.map(([x, y], i) => <path key={i} d={`M${x - 26} ${y + 14} L${x} ${y - 22} L${x + 26} ${y + 14}Z`} fill="#cbb98e" stroke="#5a4630" strokeWidth={3} />)}
      {Object.entries(RIVERS).map(([n, pts]) => <g key={n}><path d={`M${pts.map((q) => P(q).join(' ')).join(' L')}`} fill="none" stroke="#5d8aa0" strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
        {(() => { const m = P(pts[Math.floor(pts.length / 2)]); return <text x={m[0] + 10} y={m[1] - 10} fontFamily="Lora" fontStyle="italic" fontSize={24} fill="#2a4a5a">{n}</text>; })()}</g>)}
      {show.map((n) => { const [x, y] = P(CITIES[n]); return <g key={n}><circle cx={x} cy={y} r={n === 'Herzogenaurach' ? 11 : 8} fill={n === 'Herzogenaurach' ? '#d0262b' : '#3a2a1a'} stroke="#efe3c0" strokeWidth={3} />
        <text x={x + 14} y={y - 10} fontFamily="Lora" fontWeight={n === 'Herzogenaurach' ? 700 : 400} fontSize={n === 'Herzogenaurach' ? 30 : 26} fill="#2a1a10">{n}</text></g>; })}
      <Frame title="Deutschland" sub="um 1925" />
      {children?.(P)}
    </g>
  );
};

// ---------- world map with routes from Herzogenaurach ----------
export const WorldMap: React.FC<{k?: number; targets?: LL[]}> = ({k = 1, targets = [[-74, 40.7], [-43.2, -22.9], [139.7, 35.7], [151.2, -33.9], [18.4, -33.9], [37.6, 55.75], [-118.2, 34.05]]}) => {
  const proj = geoNaturalEarth1().scale(330).translate([960, 580]); const path = geoPath(proj);
  const P = (ll: LL) => proj(ll) as [number, number];
  const [hx, hy] = P([10.88, 49.57]);
  return (
    <g>
      <Paper id="wd" />
      <rect width={1920} height={1080} fill="#c9d5cf" /><rect width={1920} height={1080} fill="url(#wdsea)" />
      <path d={path(geoGraticule10()) ?? ''} fill="none" stroke="#8a9a96" strokeWidth={1.5} opacity={0.6} />
      <path d={path(LAND110) ?? ''} fill="#7c6a4c" opacity={0.25} transform="translate(5 7)" />
      <path d={path(LAND110) ?? ''} fill="url(#wd)" stroke="#4a3624" strokeWidth={3} />
      {targets.map((tg, i) => { const [x, y] = P(tg); const kk = Math.max(0, Math.min(1, k * targets.length - i * 0.6));
        const mx = (hx + x) / 2, my = Math.min(hy, y) - 160;
        return <g key={i}><path d={`M${hx} ${hy} Q${mx} ${my} ${x} ${y}`} fill="none" stroke="#d0262b" strokeWidth={5} strokeDasharray="14 9" pathLength={1} style={{strokeDasharray: `${kk} 1`}} />
          {kk > 0.98 && <Shoe x={x} y={y + 10} s={0.16} kind="spike" />}</g>; })}
      <circle cx={hx} cy={hy} r={12} fill="#d0262b" stroke={INK} strokeWidth={4} />
      <rect x={24} y={24} width={1872} height={1032} fill="none" stroke="#4a3624" strokeWidth={8} />
    </g>
  );
};
