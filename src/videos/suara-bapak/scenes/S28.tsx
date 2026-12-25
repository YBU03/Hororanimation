import React from "react";
import { Easing, random, staticFile } from "remotion";
import { Par, RED, Tx, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../cahaya";

export const S28: React.FC = () => {
  const { t, dur } = useShot(); let n = 0;
  return (
    <Panggung amb="#8d7b68" bloom={0.3} from={[135, 240, 1]} to={[135, 240, 1.05]} redup={ramp(t, dur - 0.5, dur)} sinar={[{ x: 135, y: 200, r: 300, c: "#ffd9a8", i: 1, fl: 0.1 }]}>
      <rect x={-100} y={-100} width={500} height={700} fill="#1c1512" />
      <Par>{["SUARA", "BAPAK"].map((w, r) => w.split("").map((ch, i) => { const id = n++; const a = 0.08 + id * 0.04; const k = ramp(t, a, a + 0.15, 0, 1, Easing.in(Easing.quad)); return t < a ? null : <g key={id} opacity={k} transform={`translate(${45 + i * 45} ${140 + r * 56}) rotate(${(random("sb" + id) - 0.5) * 13}) scale(${1.7 - k * 0.7})`}><path filter="url(#cut)" d={`M-20 ${-24 + random("sa" + id) * 4} L20 -25 L${19 + random("sc" + id) * 4} 24 L-21 25Z`} fill={r && i === 4 ? RED : ["#e7d9b8", "#dcbf8e", "#efe5cb"][id % 3]} /><Tx x={0} y={14} s={39} w={900} c={r && i === 4 ? "#f5ead2" : "#2a1a10"}>{ch}</Tx></g>; }))}
        <g opacity={ramp(t, 0.6, 1.1)}><Tx x={135} y={254} s={13.5} c="#f2e6cc" w={800}>Kalau sudah senja, pulang.</Tx><clipPath id="logo"><circle cx={135} cy={305} r={33} /></clipPath><circle cx={135} cy={305} r={35.5} fill="#efe5cb" /><image href={staticFile("img/sandeykala.png")} x={102} y={272} width={66} height={66} clipPath="url(#logo)" /><Tx x={135} y={360} s={15} c="#f2e6cc" w={900} ls={1}>Sandeykala</Tx><Tx x={135} y={380} s={10.5} c="#efe3c8" w={700}>Cerita ini fiksi. Ikuti untuk cerita berikutnya.</Tx></g></Par>
    </Panggung>
  );
};
