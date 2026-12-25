import React from "react";
import { Damar, Ground, Hills, Par, Sky, Stage, Sun, Wall, osc, ramp, useShot } from "../kit";

export const S15: React.FC = () => {
  const { t, q, line } = useShot(); const s = line(1).a;
  return (
    <Stage mood="dusk" from={[135, 258, 1.02]} to={[140, 300, 1.32]}>
      <Par d={0.1}><Sky m="dusk" /><Sun x={64} y={178} /></Par><Hills m="dusk" y={290} />
      <Par><Ground m="dusk" y={345} /><Wall x0={-50} x1={60} y={362} rows={3} w={24} h={14} seed="i" /><Wall x0={214} x1={330} y={364} rows={3} w={24} h={14} seed="j" />
        {Array.from({ length: 9 }, (_, i) => { const a = 0.5 + i * 0.42; const x = 10 + i * 31 + (i % 2) * 6, y = 392 + (i % 3) * 32; return <g key={i} opacity={ramp(t, a, a + 0.5, 0, 0.62)} transform={`translate(${x + osc(q, 3, 2.4, i * 0.2)} ${y}) skewX(-36) scale(${0.9 + (i % 3) * 0.16})`} filter="url(#blurS)"><path d="M-11 0 Q-15 -44 -7 -56 Q0 -62 7 -56 Q15 -44 11 0Z" fill="#150705" /><circle cy={-70} r={12} fill="#150705" />{i % 3 === 0 && <path d="M-22 -72 L0 -90 L22 -72Z" fill="#150705" />}{i % 3 === 1 && <path d={`M9 -46 L${30 + osc(q, 1.4, 5, i)} -60 L32 -54 L10 -36Z`} fill="#150705" />}</g>; })}
        <Damar x={140} y={410} s={0.72} pack="#8a5230" eyes="wide" brow="up" mouth="open" noBlink look={[osc(q, 1.3, 3.4), 0]} head={osc(q, 1.3, 9)} lean={t > s ? osc(q, 0.24, 1.2) : 0} la={[14, 30]} ra={[-14, -30]} /></Par>
    </Stage>
  );
};
