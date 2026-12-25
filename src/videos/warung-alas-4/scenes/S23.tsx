import React from "react";
import { Easing, random, staticFile } from "remotion";
import { Par, RED, Tx, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Aturan } from "../../warung-alas-1/tokoh";

export const S23: React.FC = () => {
  const { t, dur } = useShot(); let n = 0;
  return (
    <Panggung amb="#8d7b68" bloom={0.3} from={[135, 240, 1]} to={[135, 240, 1.05]} redup={ramp(t, dur - 0.5, dur)} sinar={[{ x: 135, y: 200, r: 300, c: "#ffd9a8", i: 1, fl: 0.1 }]}>
      <rect x={-100} y={-100} width={500} height={700} fill="#1c1512" />
      <Par>{["WARUNG", "TENGAH", "ALAS"].map((w, r) => w.split("").map((ch, i) => { const id = n++; const a = 0.06 + id * 0.028; const k = ramp(t, a, a + 0.15, 0, 1, Easing.in(Easing.quad)); const m = r === 2 && i === 3; return t < a ? null : <g key={id} opacity={k} transform={`translate(${135 + (i - (w.length - 1) / 2) * 36} ${112 + r * 43}) rotate(${(random("wa" + id) - 0.5) * 12}) scale(${(1.7 - k * 0.7) * 0.8})`}><path filter="url(#cut)" d={`M-20 ${-24 + random("wb" + id) * 4} L20 -25 L${19 + random("wc" + id) * 4} 24 L-21 25Z`} fill={m ? RED : ["#e7d9b8", "#dcbf8e", "#efe5cb"][id % 3]} /><Tx x={0} y={14} s={39} w={900} c={m ? "#f5ead2" : "#2a1a10"}>{ch}</Tx></g>; }))}
        <g opacity={ramp(t, 0.6, 1.1)}><Tx x={135} y={244} s={13.5} c="#ffc56b" w={900} ls={0.6}>Episode 4: Aturan Tujuh</Tx><Tx x={135} y={263} s={13} c="#f2e6cc" w={800}>TAMAT</Tx><clipPath id="logo"><circle cx={135} cy={308} r={29} /></clipPath><circle cx={135} cy={308} r={31.5} fill="#efe5cb" /><image href={staticFile("img/sandeykala.png")} x={106} y={279} width={58} height={58} clipPath="url(#logo)" /><Tx x={135} y={360} s={15} c="#f2e6cc" w={900} ls={1}>Sandeykala</Tx><Tx x={135} y={380} s={12} c="#ffc56b" w={800}>Kalau sudah senja, pulang.</Tx><Tx x={135} y={398} s={9.5} c="#efe3c8" w={700}>Cerita ini fiksi.</Tx></g></Par>
    </Panggung>
  );
};
