import React from "react";
import { Damar, Hills, Par, RED, Sky, Stage, Stone, Wall, osc, ramp, useShot } from "../kit";

export const S27: React.FC = () => {
  const { t, q, talk, line } = useShot(); const cut = line(1).a - 0.2; const sh = osc(q, 0.17, 1);
  if (t > cut) return (
    <Stage mood="dusk" from={[135, 250, 0.98]} to={[135, 236, 1.2]}>
      <Par d={0.1}><Sky m="dusk" /></Par><Hills m="dusk" y={270} /><Par d={0.6}><Wall x0={-60} x1={340} y={330} rows={5} seed="o" /></Par>
      <Par><Damar x={135} y={590} s={2.2} wet eyes="half" look={[-1.5, 2.2]} brow="sad" mouth="sad" talk={talk("Damar")} head={-5} /></Par>
    </Stage>
  );
  return (
    <Stage mood="dusk" from={[130, 300, 1.06]} to={[140, 286, 1.3]}>
      <rect x={-100} y={-100} width={500} height={800} fill="#8c4322" /><Par d={0.7}><Wall x0={-40} x1={330} y={520} rows={34} seed="p" /></Par>
      <Par><g transform={`translate(${sh * 0.8} ${ramp(t, 0.2, 2.6, -56, 0)}) rotate(${sh * 0.5} 140 330)`}><Stone x={138} y={248} w={104} h={62} seed="besar" />
        <g filter="url(#cut)"><path d="M112 560 L108 372 Q138 356 172 372 L176 560Z" fill="#2c7560" /><path d="M106 380 Q140 366 174 380 V392 Q140 378 106 392Z" fill="#1f5646" /><path d="M116 376 Q104 330 112 300 L118 268 Q124 260 130 268 L131 292 L134 262 Q141 254 147 262 L147 292 L151 264 Q158 257 163 266 L161 298 L168 280 Q176 276 178 286 Q176 320 164 376Z" fill="#b07a4e" /><path d="M120 322 l15 9 M142 308 l14 -5 M130 344 l18 3 M150 330 l9 8" stroke={RED} strokeWidth="2.6" strokeLinecap="round" /><path d="M118 268 q6 -5 12 0 v6 q-6 3 -12 0Z M134 262 q7 -6 13 0 v7 q-7 3 -13 0Z M151 264 q7 -5 12 2 v6 q-7 3 -12 -1Z" fill="#8d8478" /></g></g></Par>
    </Stage>
  );
};
