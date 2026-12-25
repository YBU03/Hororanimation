import React from "react";
import { Fog, Grass, Ground, Hills, Par, Sky, Stage, Tx, Wall, osc, ramp, useShot } from "../kit";

export const S11: React.FC = () => {
  const { t, q } = useShot();
  return (
    <Stage mood="fog" from={[135, 252, 1.04]} to={[135, 222, 1.2]}>
      <Par d={0.1}><Sky m="fog" /></Par><Hills m="fog" y={290} /><Fog y={310} o={0.6} /><Par d={0.85}><Ground m="fog" y={350} /><Wall x0={-50} x1={330} y={424} rows={5} seed="f" /></Par>
      <Par><g transform={`rotate(${osc(q, 2.4, 1.8)} 135 400)`} filter="url(#cut)"><rect x={129} y={226} width={11} height={190} fill="#4a3424" />
        <path d="M38 164 L228 158 L236 180 L230 246 L42 250 L34 210Z" fill="#6f4d30" /><path d="M42 186 Q130 180 232 184 M40 222 Q120 228 232 218 M60 172 q30 4 60 0" stroke="#0004" fill="none" strokeWidth="1.3" /><circle cx={134} cy={172} r={3} fill="#222" />
        <Tx x={134} y={202} s={17.5} c="#eadfc4" w={900} ls={0.3}>JANGAN SENTUH</Tx><Tx x={134} y={232} s={24} c="#eadfc4" w={900} ls={1}>BATUNYA</Tx></g>
        <path d="M36 246 Q60 262 58 296 M224 244 Q214 270 222 300" stroke="#5f7048" strokeWidth="4" fill="none" /></Par>
      <Par d={1.5}><Grass y={484} c="#46543f" h={46} n={36} sway={ramp(t, 0, 1, 1, 1.4)} /></Par>
    </Stage>
  );
};
