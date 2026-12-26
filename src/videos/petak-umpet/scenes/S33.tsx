import React from "react";
import { Ibu, Par, osc, ramp, useShot, walk } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, SENJA } from "../../warung-alas-1/tokoh";
import { Laras, Banyu, Teras } from "../tokoh";

export const S33: React.FC = () => {
  const { q, t } = useShot(); const w = walk(q, 1.5, 24); const k = ramp(t, 0, 3.2, 0, 1, (x) => x);
  return (
    <Panggung amb="#7a5240" bloom={0.46} from={[135, 262, 1.02]} to={[130, 256, 1.12]} sinar={[{ x: 250, y: 160, r: 300, c: SENJA, i: 0.95 }, { x: 86, y: 270, r: 190, c: BOHLAM, i: 0.95 }]}>
      <Par><Teras senja buka={1} /><Ibu x={88} y={420} s={1.06} mouth="smile" look={[2.6, 0.6]} ra={[-140, -20 + osc(t, 0.5, 14)]} /><Laras x={268 - k * 66} y={480} s={1.04} eyes="happy" mouth="smile" ll={w.ll} rl={w.rl} la={[30, -30]} ra={[-30, 30]} /><Banyu x={222 - k * 66} y={486} s={0.82} eyes="happy" mouth="smile" ll={w.rl} rl={w.ll} la={[30, -30]} ra={[-30, 30]} /></Par>
    </Panggung>
  );
};
