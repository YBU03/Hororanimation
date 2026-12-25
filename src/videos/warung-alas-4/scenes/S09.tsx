import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Pojok } from "../../warung-alas-1/tokoh";
import { Uang } from "../../warung-alas-3/tokoh";
import { Daun, TumpukDaun } from "../tokoh";

export const S09: React.FC = () => {
  const { t, line } = useShot(); const a = line(0).a; const k = ramp(t, a + 1.1, a + 2.1);
  return (
    <Panggung amb="#241c1c" bloom={0.32} from={[135, 280, 1.1]} to={[135, 300, 1.4]} sinar={[{ x: 100, y: 190, r: 250, c: BOHLAM, i: 0.9 - k * 0.3, fl: 0.1 }, { x: 140, y: 340, r: 170, c: "#ffb35a", i: 0.85 }]}>
      <Par d={0.6}><Pojok /></Par><Par><path d="M-110 270 H380 V700 H-110Z" fill="#8f6239" /><path d="M-80 326 H350 M-96 400 H366" stroke="#0003" strokeWidth="2" /><g filter="url(#cut)"><path d="M-20 520 L26 360 Q34 318 70 326 L200 326 Q236 318 244 360 L290 520 L200 520 L186 392 H84 L70 520Z" fill="#9c4438" /><path d="M52 372 Q44 330 78 318 Q136 344 192 318 Q226 330 218 372 Q190 398 135 392 Q80 398 52 372Z" fill="#ad7449" /></g>
        <g opacity={1 - k}><Uang x={135} y={338} s={1.1} n={12} /></g><g opacity={ramp(t, a + 0.9, a + 1.5)}><TumpukDaun x={135} y={336} s={1.15} n={18} /></g>{k > 0 && Array.from({ length: 9 }, (_, i) => { const u = Math.max(0, t - a - 1.5 - i * 0.12); return u > 0 && <Daun key={i} v={i} x={80 + i * 14 + osc(u, 1.2, 12, i * 0.2)} y={340 + u * u * 90} r={i * 50 + u * 120} s={0.8} />; })}</Par>
    </Panggung>
  );
};
