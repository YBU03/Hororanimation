import "@fontsource/archivo/700.css";
import "@fontsource/archivo/800.css";
import "@fontsource/archivo/900.css";
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Audio, continueRender, delayRender, Sequence, staticFile, useCurrentFrame } from "remotion";
import { FONT, ShotProvider } from "./kit";
import { SCENES } from "./scenes";
import { BARIS, FPS, frames, SHOTS } from "./timeline";

/** Label judul tetap di atas mulai S03 (kecuali kartu akhir). */
const Judul: React.FC = () => {
  const f = useCurrentFrame() - 4;
  if (f < 0) return null;
  const k = Math.min(1, f / 6);
  return (
    <div style={{ position: "absolute", top: 196, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "#dcb685", color: "#2a1a10", fontFamily: FONT, fontWeight: 800, fontSize: 32, letterSpacing: 7, padding: "11px 26px 11px 33px", clipPath: "polygon(1% 7%, 99% 0, 100% 92%, 0 100%)", transform: `rotate(-1.2deg) scale(${1.6 - k * 0.6})`, opacity: k }}>PASAR SURUP</div>
    </div>
  );
};
const Teks: React.FC = () => {
  const now = useCurrentFrame() / FPS;
  const b = BARIS.find((x) => now >= x.mulai - 0.05 && now <= x.selesai + 0.12);
  if (!b) return null;
  return (
    <div style={{ position: "absolute", top: 1330, left: 110, right: 110, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 60, lineHeight: 1.18, textWrap: "balance", color: "#fff", textShadow: "0 0 5px #000, 0 3px 5px #000, 0 5px 18px rgba(0,0,0,.85)" }}>{b.teks}</div>
  );
};

export const PasarSurup: React.FC = () => {
  const [h] = useState(() => delayRender("font"));
  useEffect(() => { Promise.all([700, 800, 900].map((w) => document.fonts.load(`${w} 40px Archivo`))).finally(() => continueRender(h)); }, [h]);
  const s3 = frames(SHOTS[2]).from, s41 = frames(SHOTS[40]).from;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {SHOTS.map((s) => { const C = SCENES[s.id]; return <Sequence key={s.id} name={s.id} {...frames(s)}><ShotProvider value={s}><C /></ShotProvider></Sequence>; })}
      <Sequence from={s3} durationInFrames={s41 - s3} name="Label judul"><Judul /></Sequence>
      <Teks />
      <Audio src={staticFile("audio/pasar-surup/final.wav")} />
    </AbsoluteFill>
  );
};
