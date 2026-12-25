import React from "react";
import { Par, ramp, useShot, walk } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Bangku, Pojok } from "../../warung-alas-1/tokoh";
import { BARA } from "../../warung-alas-2/tokoh";

export const S03: React.FC = () => {
  const { t, q, line } = useShot(); const b = line(0).b - 1.0; const T = [0.15, 0.75, 1.35]; const m = ramp(t, b, b + 0.8); const w = walk(q, 2, 20);
  return (
    <Panggung amb="#2a1e20" bloom={0.32} from={[135, 270, 1.06]} to={[135, 262, 1.02]} sinar={[{ x: 90, y: 160, r: 270, c: BOHLAM, i: 0.95, fl: 0.08 }, { x: 290, y: 280, r: 190, c: BARA, i: 0.7, fl: 0.2 }, { x: 160, y: 410, r: 170, c: BOHLAM, i: 0.8, sy: 0.6 }]}>
      <Par><Pojok />{T.map((x, i) => <g key={i} transform={`translate(${ramp(t, x - 0.15, x + 0.2, -240, 0)} ${t > x + 0.2 && t < x + 0.3 ? -3 : 0})`}><Bangku x={122 + i * 58} y={402} w={62} /></g>)}<Bagas handuk={false} x={78 - m * 44} y={456} s={1.1} eyes="wide" noBlink brow="sad" mouth={m > 0.2 ? "open" : "flat"} look={[4, m > 0.3 ? -3 : 2]} ra={m > 0 ? [-20, -30] : [-70, -30]} la={m > 0 ? [20, -70] : [-60, -30]} ll={m > 0 && m < 1 ? w.ll : [2, 0]} rl={m > 0 && m < 1 ? w.rl : [-2, 0]} /></Par>
    </Panggung>
  );
};
