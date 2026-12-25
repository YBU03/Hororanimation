import "@fontsource/archivo/700.css";
import "@fontsource/archivo/800.css";
import "@fontsource/archivo/900.css";
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, Sequence, staticFile } from "remotion";
import { DataProvider, Judul, ShotProvider, Teks } from "../pasar-surup/kit";
import { SCENES } from "./scenes";
import { DATA, frames, SHOTS } from "./timeline";

export const WarungAlas1: React.FC<{ audio?: string }> = ({ audio = "final.wav" }) => {
  const [h] = useState(() => delayRender("font"));
  useEffect(() => { Promise.all([700, 800, 900].map((w) => document.fonts.load(`${w} 40px Archivo`))).finally(() => continueRender(h)); }, [h]);
  const a = frames(SHOTS[2]).from, b = frames(SHOTS[24]).from;
  return (
    <DataProvider value={DATA}>
      <AbsoluteFill style={{ backgroundColor: "#000" }}>
        {SHOTS.map((s) => { const C = SCENES[s.id]; return <Sequence key={s.id} name={s.id} {...frames(s)}><ShotProvider value={s}><C /></ShotProvider></Sequence>; })}
        <Sequence from={a} durationInFrames={b - a} name="Label judul"><Judul>WARUNG TENGAH ALAS</Judul></Sequence>
        <Teks />
        <Audio src={staticFile(`audio/warung-alas-1/${audio}`)} />
      </AbsoluteFill>
    </DataProvider>
  );
};
