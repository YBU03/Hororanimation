import React from "react";
import { Par, Sky, Tx, ramp, useShot } from "../../pasar-surup/kit";
import { Arga, Panggung, Rim } from "../cahaya";

export const S17: React.FC = () => {
  const { t, line } = useShot(); const u = line(1).a; const k = ramp(t, 0.2, 0.9);
  const A = <Arga x={135} y={690} s={2.9} lampu={0} noBlink={t < 1.6} eyes="wide" brow={t > u ? "flat" : "sad"} look={[ramp(t, 0.3, 0.8, -4, 0), ramp(t, u, u + 1, 0, -1.6)]} />;
  return (
    <Panggung amb="#0b0e20" bloom={0.28} from={[135, 246, 1]} to={[135, 206, 1.26]} sinar={[{ x: 0, y: 300, r: 240, c: "#ff6a2a", i: 0.95 - k * 0.25, fl: 0.2 }, { x: 275, y: 210, r: 250, c: "#c6d8ff", i: 0.35 + k * 0.55 }]} rim={<Par><Rim id="r17" c="#e4edff" dx={-2.6} o={k * 0.8}>{A}</Rim></Par>}
      depan={<>{[[56, 116, -8], [214, 142, 7], [70, 296, 6], [206, 288, -5]].map(([x, y, r], i) => { const a = u + 0.25 + i * 0.48; const v = ramp(t, a, a + 0.12) * (1 - ramp(t, u + 2.35, u + 2.6)); return <g key={i} opacity={v} transform={`translate(${x} ${y}) rotate(${r}) scale(${1.5 - v * 0.5})`}><path filter="url(#cut)" d="M-34 -14 L33 -16 L35 13 L-32 15Z" fill="#e9dcc0" /><Tx x={0} y={6.5} s={18} w={900} c="#2a1a10">Arga</Tx></g>; })}</>}>
      <Par d={0.1}><Sky m="night" /></Par><Par>{A}</Par>
    </Panggung>
  );
};
