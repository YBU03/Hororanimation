import React from "react";
import { Easing } from "remotion";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { NEON, Pabrik, Sari } from "../tokoh";

export const S19: React.FC = () => {
  const { t, talk, line } = useShot(); const k = ramp(t, line(0).a - 0.1, line(0).a + 0.3, 0, 1, Easing.out(Easing.back(1.4)));
  return (
    <Panggung amb="#2c3a3e" bloom={0.32} from={[135, 250, 1.04]} to={[135, 244, 1.18]} sinar={[{ x: 140, y: 160, r: 270, c: NEON, i: 0.9, fl: 0.1 }, { x: 226, y: 320, r: 110, c: NEON, i: 0.8 }]}>
      <Par d={0.7}><Pabrik jalan={0.6} /></Par><Par><Sari x={120} y={590} s={1.92} brow="up" talk={talk("Sari")} look={[3.4, 0]} head={4} /><g transform={`translate(${226} ${420 - k * 96}) rotate(${18 + osc(t, 0.8, 1)})`} filter="url(#cut)"><path d="M-26 220 L-20 26 H20 L30 220Z" fill="#3d6a86" /><path d="M-18 30 Q-24 0 -12 -12 L-9 -56 Q-3 -64 4 -56 L6 -14 Q22 -8 18 30Z" fill="#a87048" /></g></Par>
    </Panggung>
  );
};
