import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Pojok } from "../../warung-alas-1/tokoh";
import { Uang } from "../tokoh";

export const S15: React.FC = () => {
  const { t, line } = useShot(); const T = [line(0).a + 0.4, line(1).a + 0.25, line(2).a + 0.3]; const n = [14, 13, 12, 0][T.filter((x) => t > x + 0.2).length]; const g = (x: number) => ramp(t, x - 0.35, x + 0.1) - ramp(t, x + 0.2, x + 0.6); const k = Math.max(...T.map(g)); const l = t > T[2] - 0.35; const p = T.findIndex((x) => t > x + 0.2 && t < x + 0.7);
  return (
    <Panggung amb="#1c1826" bloom={0.34} shake={l ? 1.6 : 0} from={[135, 286, 1.06]} to={[135, 296, 1.3]} sinar={[{ x: 70, y: 180, r: 240, c: BOHLAM, i: 0.85 - (l ? 0.25 : 0), fl: l ? 0.3 : 0.06 }, { x: 135, y: 350, r: 210, c: "#ffd98a", i: 0.95 }]}>
      <Par d={0.6}><Pojok /></Par><Par><path d="M-110 270 H380 V700 H-110Z" fill="#8f6239" /><path d="M-80 326 H350 M-96 400 H366" stroke="#0003" strokeWidth="2" />{n > 0 && <Uang x={112} y={346} s={1.4} n={n} />}{(l ? [0, 1] : [0]).map((i) => <g key={i} transform={`translate(${i ? 10 - (1 - k) * 170 : 180 + (1 - k) * 170} ${360 + (1 - k) * 130}) rotate(${i ? 48 : -48}) scale(${i ? -1 : 1} 1)`}>{p >= 0 && (p < 2 || i === 0) && <Uang x={-6} y={-24} s={1} n={p < 2 ? 1 : 12} />}<g filter="url(#cut)"><path d="M-22 30 L-28 300 H32 L24 30Z" fill="#9c4438" /><path d="M-20 34 Q-28 2 -14 -14 L-10 -30 Q-4 -36 -1 -28 L2 -34 Q8 -38 11 -28 L13 -22 Q20 -22 20 -10 Q28 14 20 34Z" fill="#ad7449" /></g></g>)}</Par>
    </Panggung>
  );
};
