// Capa do Short "Ludwig II." (central de produção, 2026-12-20-ludwig-ii). 1080x1920, sem nome do canal.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import './fonts';
import {INK} from './art';

const PAPER = '#e9dcc0', RED = '#c8262c', BLUE = '#2c3e5c', SEPIA = '#6b5536';

// castelo de conto de fadas original (torres finas, telhados cônicos), visto de longe sobre o morro
const Castle: React.FC<{c: string}> = ({c}) => <g fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round">
  <rect x={-150} y={-60} width={250} height={140} />
  <rect x={-40} y={-200} width={70} height={190} /><path d="M-52 -200 L-5 -330 L42 -200Z" />
  <rect x={70} y={-120} width={56} height={200} /><path d="M60 -120 L98 -220 L136 -120Z" />
  <rect x={-200} y={-90} width={60} height={170} /><path d="M-212 -90 L-170 -190 L-128 -90Z" />
  <rect x={-110} y={-130} width={42} height={80} /><path d="M-118 -130 L-89 -200 L-60 -130Z" />
  <rect x={130} y={-20} width={90} height={100} /><path d="M120 -20 L175 -80 L230 -20Z" />
  {[-120, -60, 0, 50].map((x) => <rect key={x} x={x} y={-20} width={14} height={30} fill={BLUE} stroke="none" />)}
  <g fill="#4a5a70">{[[-52, -200, -5, -330, 42], [60, -120, 98, -220, 136], [-212, -90, -170, -190, -128], [-118, -130, -89, -200, -60], [120, -20, 175, -80, 230]].map(([a, y, b, t, d], i) => <path key={i} d={`M${a} ${y} L${b} ${t} L${d} ${y}Z`} />)}</g>
</g>;

const Crown: React.FC = () => <g>
  <path d="M-90 30 L-90 -40 L-50 0 L0 -60 L50 0 L90 -40 L90 30Z" fill="#c9a43a" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  <rect x={-95} y={26} width={190} height={26} rx={6} fill="#b08a2a" stroke={INK} strokeWidth={6} />
  {[-50, 0, 50].map((x) => <circle key={x} cx={x} cy={39} r={8} fill={RED} />)}
</g>;

export const CapaLudwig: React.FC = () => <AbsoluteFill style={{background: PAPER}}>
  <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    <defs>
      <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={2} seed={4} /><feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.22  0 0 0 0 0.12  0 0 0 0.16 0" /></filter>
      <linearGradient id="sky" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#9fb0bf" /><stop offset={1} stopColor="#d9d2bf" /></linearGradient>
      <linearGradient id="lake" x1={0} y1={0} x2={0} y2={1}><stop offset={0} stopColor="#2c3e5c" /><stop offset={1} stopColor="#141c2c" /></linearGradient>
      <clipPath id="photo"><rect x={-400} y={-420} width={800} height={840} /></clipPath>
    </defs>
    <rect x={40} y={40} width={1000} height={1840} fill="none" stroke={SEPIA} strokeWidth={4} strokeDasharray="8 10" />

    {/* título */}
    <text x={540} y={250} textAnchor="middle" fontFamily="Lora" fontWeight={700} fontStyle="italic" fontSize={120} fill={INK}>Ludwig II.</text>
    <text x={540} y={340} textAnchor="middle" fontFamily="Oswald" fontWeight={600} fontSize={58} letterSpacing={10} fill={SEPIA}>DER MÄRCHENKÖNIG</text>

    {/* polaroid: castelo acima, lago escuro abaixo */}
    <g transform="translate(540 900) rotate(-3)">
      <rect x={-440} y={-460} width={880} height={1020} fill="#fbf7ec" stroke={INK} strokeWidth={7} />
      <g clipPath="url(#photo)">
        <rect x={-400} y={-420} width={800} height={840} fill="url(#sky)" />
        <circle cx={230} cy={-300} r={60} fill="#f4efe2" opacity={0.7} />
        <path d="M-400 60 L-250 -140 L-120 0 L20 -190 L180 -20 L300 -130 L400 0 L400 260 L-400 260Z" fill="#5d6b73" />
        <path d="M-400 200 Q-200 90 -40 130 Q120 80 260 150 Q340 170 400 160 L400 260 L-400 260Z" fill="#3f4a3c" />
        <g transform="translate(-10 40) scale(0.9)"><Castle c="#ece6d6" /></g>
        <ellipse cx={0} cy={215} rx={520} ry={45} fill="#e9e4d6" opacity={0.55} />
        <rect x={-400} y={250} width={800} height={180} fill="url(#lake)" />
        {[290, 330, 370, 405].map((y, i) => <path key={y} d={`M${-360 + i * 40} ${y} q60 -10 120 0 t120 0`} fill="none" stroke="#9fb0bf" strokeWidth={4} opacity={0.5} />)}
        <g transform="translate(-200 330) rotate(-16) scale(0.75)"><Crown /></g>
      </g>
      <text x={0} y={510} textAnchor="middle" fontFamily="Permanent Marker" fontSize={60} fill={INK}>13. Juni 1886</text>
    </g>

    {/* carimbo */}
    <g transform="translate(690 1250) rotate(-12) scale(0.78)" opacity={0.94}>
      <rect x={-330} y={-85} width={660} height={170} rx={14} fill="none" stroke={RED} strokeWidth={16} />
      <text y={40} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={118} letterSpacing={8} fill={RED}>UNGEKLÄRT</text>
    </g>

    {/* frase de impacto */}
    <text x={540} y={1610} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={104} fill={INK}>TOT IM SEE.</text>
    <text x={540} y={1730} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={104} fill={RED}>WARUM?</text>

    <rect width={1080} height={1920} filter="url(#grain)" />
  </svg>
</AbsoluteFill>;
