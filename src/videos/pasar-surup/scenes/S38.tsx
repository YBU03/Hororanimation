import React from "react";
import { ORANGE, Par, Stage, Stone, Wall, osc, ramp, useShot } from "../kit";

export const S38: React.FC = () => {
  const { t, q } = useShot(); const br = 1 + osc(q, 2.1, 0.018); const beat = [0.9, 1.85, 2.8].some((b) => t > b && t < b + 0.14) ? 0.014 : 0;
  return (
    <Stage mood="fog" from={[135, 252, 1.02]} to={[135, 244, 1.3]} tint={0.14}>
      <rect x={-100} y={-100} width={500} height={800} fill="#2b2824" /><Par><Wall x0={-60} x1={350} y={590} rows={14} w={62} h={46} seed="v" />
        <ellipse cx={135} cy={256} rx={78} ry={50} fill="#16100c" filter="url(#blurS)" /><circle cx={135} cy={250} r={120} fill="url(#glow)" opacity=".28" />
        <g transform={`translate(135 250) scale(${br + beat})`}><Stone x={0} y={0} w={136} h={84} seed="akhir" c="#a5633f" /><path d="M-26 6 q6 -4 12 0 M14 6 q6 -4 12 0 M-10 22 q10 -5 20 0" stroke="#5d3320" strokeWidth="2.4" fill="none" opacity={ramp(t, 1.2, 3, 0, 0.55)} strokeLinecap="round" /></g>
        <g filter="url(#cut)"><path d="M84 282 Q100 270 128 276 L160 272 L168 296 L150 292 L140 306 L122 296 L104 308 L92 298Z" fill={ORANGE} /><path d="M96 280 L100 300 M114 276 L118 296 M134 276 L138 298 M150 274 L154 292" stroke="#0003" strokeWidth="1.6" /><circle cx={84} cy={300} r={9} fill={ORANGE} /></g>
        {[0, 1, 2, 3, 4].map((i) => { const k = (t * 0.4 + i / 5) % 1; return <path key={i} d={`M${96 + i * 20} ${212 - k * 70} q${osc(q, 1.8, 11, i * 0.2)} -14 0 -28 t0 -28`} stroke="#fff8ea" strokeWidth={5 + k * 6} fill="none" opacity={(1 - k) * 0.38} strokeLinecap="round" filter="url(#blurS)" />; })}</Par>
    </Stage>
  );
};
