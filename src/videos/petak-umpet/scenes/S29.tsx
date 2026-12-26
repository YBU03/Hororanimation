import React from "react";
import { Easing } from "remotion";
import { Par, ramp, useShot, walk } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { BULAN, Laras, Banyu, Teras } from "../tokoh";

export const S29: React.FC = () => {
  const { q, t, line } = useShot(); const a = line(0).a + 0.9; const w = walk(q, 1.1, 16 * (1 - ramp(t, a - 0.3, a))); const k = ramp(t, 0, a, 0, 1, Easing.out(Easing.quad)); const n = [0, 0.4, 0.8].some((x) => t > a + 0.75 + x && t < a + 0.88 + x);
  return (
    <Panggung amb="#1c2342" bloom={0.4} from={[150, 262, 1.02]} to={[126, 256, 1.18]} sinar={[{ x: 210, y: 210, r: 130, c: BOHLAM, i: 0.9 }, { x: 90, y: 330, r: 190, c: BULAN, i: 0.85 }]}>
      <Par><Teras buka={0} /><Laras back x={150 - k * 40} y={470 - k * 16} s={1.12} ll={w.ll} rl={w.rl} la={t > a ? [n ? 158 : 150, 24] : [6, 6]} /><Banyu kotor back x={210 - k * 38} y={478 - k * 16} s={0.86} ll={w.rl} rl={w.ll} la={[24, 6]} /></Par>
    </Panggung>
  );
};
