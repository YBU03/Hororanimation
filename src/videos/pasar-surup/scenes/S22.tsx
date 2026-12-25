import React from "react";
import { Damar, Ibu, Par, Room, Stage, osc, ramp, useShot } from "../kit";

export const S22: React.FC = () => {
  const { t, q } = useShot(); const d = ramp(t, 0, 4.6);
  return (
    <Stage mood="home" from={[128, 266, 1.06]} to={[164, 292, 1.3]}>
      <Par d={0.8}><Room /><g filter="url(#sh)"><rect x={22} y={110} width={74} height={92} fill="#6b4126" /><rect x={29} y={117} width={60} height={78} fill={d > 0.5 ? "#a5522c" : "#e08a3c"} /><path d="M59 117 V195 M29 156 H89" stroke="#6b4126" strokeWidth="4" /></g><rect x={29} y={117} width={60} height={78} fill="#141a33" opacity={d * 0.55} />
        <g filter="url(#sh)"><rect x={186} y={130} width={46} height={56} fill="#5b3a22" /><rect x={191} y={135} width={36} height={46} fill="#cfd8c8" /></g><svg x={191} y={135} width={36} height={46} viewBox="95 -5 80 102"><Damar x={135} y={215} mouth="smile" shadow={false} noBlink /></svg></Par>
      <Par><Ibu x={74} y={446} s={1.04} eyes="half" look={[2.6, 2.4]} brow="sad" mouth="sad" head={7} ra={[-ramp(t, 0.1, 0.6, 20, 64), -ramp(t, 0.1, 0.6, 10, 26)]} />
        <g filter="url(#cut)"><path d="M218 282 h8 v170 h-8Z M218 296 h42 v6 h-42Z M218 322 h42 v6 h-42Z M254 282 h8 v170 h-8Z M212 372 h52 v8 h-52Z" fill="#5c3b22" /></g>
        <g filter="url(#cut)"><rect x={96} y={352} width={134} height={11} fill="#6e4628" /><rect x={106} y={362} width={9} height={92} fill="#54341d" /><rect x={212} y={362} width={9} height={92} fill="#54341d" /></g>
        {[132, 194].map((x, i) => <g key={x} opacity={i ? ramp(t, 2.7, 3) : 1} transform={`translate(0 ${i ? ramp(t, 2.7, 3.02, -12, 0) : 0})`}><g filter="url(#sh)"><ellipse cx={x} cy={350} rx={25} ry={6} fill="#f1ecdd" /><path d={`M${x - 15} 347 Q${x} 322 ${x + 15} 347Z`} fill="#fffdf6" /></g>{(i === 0 || t > 3) && [0, 1, 2].map((k) => <path key={k} d={`M${x - 8 + k * 8} 326 q${osc(q, 1.6, 6, k * 0.3)} -12 0 -22 t0 -20`} stroke="#fff" strokeWidth="2" fill="none" opacity=".4" />)}</g>)}</Par>
      <rect width={270} height={480} fill="#101530" opacity={d * 0.24} />
    </Stage>
  );
};
