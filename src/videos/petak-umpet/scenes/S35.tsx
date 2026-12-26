import React from "react";
import { Fog, Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BULAN, Kebun } from "../tokoh";

export const S35: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).b - 0.9, line(0).b);
  return (
    <Panggung amb="#1a2240" bloom={0.42} from={[135, 262, 1.04]} to={[135, 330, 1.42]} sinar={[{ x: 135, y: 390, r: 150, c: BULAN, i: 1 - k * 0.3 }, { x: 60, y: 90, r: 240, c: BULAN, i: 0.5 }]} depan={<Fog y={450} o={0.35} c="#8ea0d8" alas />}>
      <Par><Kebun /><g filter="url(#cut)">{[[112, 402, -16], [152, 416, 12]].map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}><path d="M-12 -26 Q0 -38 12 -26 Q15 0 10 22 Q0 32 -10 22 Q-15 0 -12 -26Z" fill="#c8542f" /><path d="M-11 -4 Q0 -24 11 -4" stroke="#efe5cb" strokeWidth="4.500" fill="none" /></g>)}</g>{Array.from({ length: 7 }, (_, i) => { const u = (t * 0.22 + i / 7) % 1; return <path key={i} d="M0 0 Q9 -6 21 1 Q9 6 0 0Z" fill="#a08a3e" transform={`translate(${40 + i * 32 + Math.sin(u * 7 + i) * 16} ${120 + u * 330}) rotate(${u * 300})`} />; })}</Par>
    </Panggung>
  );
};
