import "@fontsource/archivo/900.css";
import React, { useEffect, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, Img, random, staticFile } from "remotion";
import { Defs, Ghost, Hills, Lamp, Perempuan, RED, Sky, Tx } from "../videos/pasar-surup/kit";

/** Foto profil Sandeykala. Semua yang penting ada di dalam lingkaran (TikTok/IG memotong bulat). */
const Huruf: React.FC<{ kata: string; y: number; w: number; s: number; merah?: number }> = ({ kata, y, w, s, merah = -1 }) => (
  <>{kata.split("").map((h, i) => {
    const k = kata + i; const x = 135 + (i - (kata.length - 1) / 2) * w; const a = w * 0.47; const b = s * 0.62;
    return <g key={k} transform={`translate(${x} ${y + (random(k + "y") - 0.5) * 3}) rotate(${(random(k) - 0.5) * 10})`}><path filter="url(#cut)" d={`M${-a} ${-b + random(k + "a") * 2} L${a} ${-b - 1} L${a - random(k + "b") * 2} ${b} L${-a - 0.5} ${b + 1}Z`} fill={i === merah ? RED : ["#efe5cb", "#e3cfa2", "#f3ead4"][i % 3]} /><Tx x={0} y={s * 0.36} s={s} w={900} c={i === merah ? "#f7ecd6" : "#2a1a10"}>{h}</Tx></g>;
  })}</>
);
const Matahari: React.FC<{ y: number; r: number }> = ({ y, r }) => <><circle cx={135} cy={y} r={r * 1.7} fill="url(#glow)" /><circle cx={135} cy={y} r={r} fill="#ffc95f" filter="url(#sh)" /><circle cx={135} cy={y} r={r * 0.82} fill="#ffdd8c" opacity=".55" /></>;

export const Profil: React.FC<{ v: number }> = ({ v }) => {
  const [h] = useState(() => delayRender("font"));
  useEffect(() => { document.fonts.load("900 40px Archivo").finally(() => continueRender(h)); }, [h]);
  return (
    <AbsoluteFill style={{ backgroundColor: "#c4541f" }}>
      <svg viewBox="0 0 270 270" width={1080} height={1080} style={{ position: "absolute" }}>
        <Defs /><Sky m="dusk" />
        {v === 1 && <><Matahari y={118} r={92} /><g transform="translate(0 -22)"><Hills m="dusk" y={290} /></g><Perempuan x={135} y={432} s={1.72} faceless shadow={false} /></>}
        {v === 2 && <><Matahari y={112} r={90} /><g transform="translate(0 -22)"><Hills m="dusk" y={290} /></g><Ghost v={2} x={112} y={378} s={1.42} shadow={false} ra={[-55, -100]} /><Lamp x={208} y={197} s={1.6} /></>}
        {v === 3 && <><Matahari y={112} r={78} /><g transform="translate(0 -62)"><Hills m="dusk" y={290} /></g><Perempuan x={135} y={196} s={0.74} faceless shadow={false} /><path d="M-10 178 Q60 164 135 176 T280 172 V280 H-10Z" fill="#2a120c" filter="url(#sh)" /><Huruf kata="SANDEY" y={186} w={31} s={29} /><Huruf kata="KALA" y={222} w={31} s={29} merah={3} /></>}
      </svg>
      <Img src={staticFile("img/kertas.jpg")} style={{ position: "absolute", left: -60, top: -300, mixBlendMode: "multiply", opacity: 0.7 }} />
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 48%, transparent 48%, rgba(20,6,3,.55) 78%)" }} />
    </AbsoluteFill>
  );
};
