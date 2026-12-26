import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Absen, NEON, Pabrik } from "../tokoh";

export const S17: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).a + 1.3, line(0).a + 1.75);
  return (
    <Panggung amb="#33403e" bloom={0.34} shake={0.7} from={[135, 236, 1.03]} to={[140, 226, 1.36]} sinar={[{ x: 135, y: 210, r: 230, c: NEON, i: 0.85, fl: 0.08 }, { x: 180, y: 220, r: 80, c: "#ff5a48", i: k * 0.7 }]}>
      <Par d={0.6}><Pabrik baris={false} /></Par><Par><Absen x={135} y={214} s={1.08} r={-3 + osc(t, 0.16, 0.5)} k={k} /><g filter="url(#cut)"><path d="M-60 520 L14 330 Q20 306 44 306 L66 318 Q70 332 54 336 L40 352 L10 520Z" fill="#8a8f86" /><path d="M22 326 Q26 304 44 304 L68 314 Q74 330 56 336 L40 350Z" fill="#9c6843" /></g></Par>
    </Panggung>
  );
};
