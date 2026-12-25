import "@fontsource/archivo/700.css";
import "@fontsource/archivo/800.css";
import "@fontsource/archivo/900.css";
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, Sequence, staticFile } from "remotion";
import { Judul, ShotProvider, Teks } from "./kit";
import { SCENES } from "./scenes";
import { frames, SHOTS } from "./timeline";

export const PasarSurup: React.FC = () => {
  const [h] = useState(() => delayRender("font"));
  useEffect(() => { Promise.all([700, 800, 900].map((w) => document.fonts.load(`${w} 40px Archivo`))).finally(() => continueRender(h)); }, [h]);
  const s3 = frames(SHOTS[2]).from, s41 = frames(SHOTS[40]).from;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {SHOTS.map((s) => { const C = SCENES[s.id]; return <Sequence key={s.id} name={s.id} {...frames(s)}><ShotProvider value={s}><C /></ShotProvider></Sequence>; })}
      <Sequence from={s3} durationInFrames={s41 - s3} name="Label judul"><Judul>PASAR SURUP</Judul></Sequence>
      <Teks />
      <Audio src={staticFile("audio/pasar-surup/final.wav")} />
    </AbsoluteFill>
  );
};
