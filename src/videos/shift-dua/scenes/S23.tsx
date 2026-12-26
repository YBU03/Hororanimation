import React from "react";
import { Easing } from "remotion";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { DINGIN, NEON, Pabrik, Pekerja } from "../tokoh";

export const S23: React.FC = () => {
  const { t } = useShot(); const j = (a: number) => ramp(t, a, a + 0.42, 0, 1, Easing.in(Easing.quad)); const O: [number, number, number, number, number][] = [[20, 424, 0, 0.2, -1], [252, 436, 1, 0.75, 1], [44, 476, 2, 1.25, -1], [226, 494, 3, 1.75, 1]];
  return (
    <Panggung amb="#1c2630" bloom={0.34} shake={O.some((o) => t > o[3] + 0.4 && t < o[3] + 0.52) ? 5 : 0.3} from={[135, 262, 1.02]} to={[135, 290, 1.14]} sinar={[{ x: 135, y: 200, r: 280, c: NEON, i: 0.6, fl: 0.2 }, { x: 135, y: 420, r: 200, c: DINGIN, i: 0.65 }]}>
      <Par><Pabrik jalan={0} nyala={(i) => (i === 2 ? 0.8 + Math.sin(t * 29) * 0.2 : 0.15)} />{O.map(([x, y, v, a, e]) => { const k = j(a); return <g key={v} transform={`translate(${x + e * k * 6} ${y - k * 18}) rotate(${e * -k * 88})`}><Pekerja v={v} x={0} y={0} s={0.98} eyes="closed" noBlink mouth={k > 0.9 ? "flat" : "open"} brow="sad" shadow={false} head={e * k * 8} /></g>; })}</Par>
    </Panggung>
  );
};
