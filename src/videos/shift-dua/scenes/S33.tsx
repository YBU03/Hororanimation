import React from "react";
import { Easing, random, staticFile } from "remotion";
import { Par, RED, Tx, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";

export const S33: React.FC = () => {
  const { t, dur } = useShot(); let n = 0;
  return (
    <Panggung amb="#8d7b68" bloom={0.3} from={[135, 240, 1]} to={[135, 240, 1.05]} redup={ramp(t, dur - 0.5, dur)} sinar={[{ x: 135, y: 200, r: 300, c: "#ffd9a8", i: 1, fl: 0.1 }]}>
      <rect x={-100} y={-100} width={500} height={700} fill="#1c1512" />
      <Par>{["SHIFT", "DUA"].map((w, r) => w.split("").map((ch, i) => { const id = n++; const a = 0.06 + id * 0.028; const k = ramp(t, a, a + 0.15, 0, 1, Easing.in(Easing.quad)); const m = r === 1 && i === 2; return t < a ? null : <g key={id} opacity={k} transform={`translate(${135 + (i - (w.length - 1) / 2) * 38} ${122 + r * 50}) rotate(${(random("wa" + id) - 0.5) * 12}) scale(${(1.7 - k * 0.7) * 0.88})`}><path filter="url(#cut)" d={`M-20 ${-24 + random("wb" + id) * 4} L20 -25 L${19 + random("wc" + id) * 4} 24 L-21 25Z`} fill={m ? RED : ["#e7d9b8", "#dcbf8e", "#efe5cb"][id % 3]} /><Tx x={0} y={14} s={39} w={900} c={m ? "#f5ead2" : "#2a1a10"}>{ch}</Tx></g>; }))}
        <g opacity={ramp(t, 0.6, 1.1)}><Tx x={135} y={244} s={11} c="#ffc56b" w={900} ls={0.2}>Sudahkah kamu kirim doa untuknya?</Tx><Tx x={135} y={263} s={11.5} c="#f2e6cc" w={800}>Al-Fatihah untuk yang sudah pergi.</Tx><clipPath id="logo"><circle cx={135} cy={308} r={29} /></clipPath><circle cx={135} cy={308} r={31.5} fill="#efe5cb" /><image href={staticFile("img/sandeykala.png")} x={106} y={279} width={58} height={58} clipPath="url(#logo)" /><Tx x={135} y={360} s={15} c="#f2e6cc" w={900} ls={1}>Sandeykala</Tx><Tx x={135} y={380} s={12} c="#ffc56b" w={800}>Kalau sudah senja, pulang.</Tx><Tx x={135} y={398} s={9} c="#efe3c8" w={700}>Terinspirasi cerita penonton, didramatisasi.</Tx><Tx x={135} y={411} s={9} c="#efe3c8" w={700}>Nama dan tempat disamarkan.</Tx></g></Par>
    </Panggung>
  );
};
