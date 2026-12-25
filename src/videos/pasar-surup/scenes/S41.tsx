import React from "react";
import { Easing, random } from "remotion";
import { Par, RED, Stage, Tx, ramp, useShot } from "../kit";

export const S41: React.FC = () => {
  const { t, dur } = useShot(); const w = ["PASAR", "SURUP"]; let n = 0;
  return (
    <Stage mood="dusk" from={[135, 240, 1]} to={[135, 240, 1.06]} tint={0.1}>
      <rect x={-100} y={-100} width={500} height={700} fill="#15100d" /><circle cx={135} cy={220} r={210} fill="url(#glow)" opacity={0.28 * ramp(t, 0.1, 1.2)} />
      <Par>{w.map((word, r) => word.split("").map((ch, i) => { const id = n++; const a = 0.12 + id * 0.05; const k = ramp(t, a, a + 0.16, 0, 1, Easing.in(Easing.quad)); return t < a ? null : (
        <g key={id} opacity={k} transform={`translate(${45 + i * 45} ${188 + r * 58}) rotate(${(random("tr" + id) - 0.5) * 13}) scale(${1.7 - k * 0.7})`}><path filter="url(#cut)" d={`M-20 ${-24 + random("ta" + id) * 4} L20 -25 L${19 + random("tb" + id) * 4} 24 L-21 25Z`} fill={id === 7 ? RED : ["#e7d9b8", "#dcbf8e", "#efe5cb"][id % 3]} /><Tx x={0} y={14} s={39} w={900} c={id === 7 ? "#f5ead2" : "#2a1a10"}>{ch}</Tx></g>); }))}
        <g opacity={ramp(t, 1.1, 1.7)}><Tx x={135} y={306} s={12.5} c="#d9cdb4" w={700}>Cerita ini fiksi.</Tx><Tx x={135} y={330} s={12.5} c="#d9cdb4" w={700}>Ikuti untuk cerita berikutnya.</Tx></g></Par>
      <rect width={270} height={480} fill="#000" opacity={ramp(t, dur - 0.7, dur)} />
    </Stage>
  );
};
