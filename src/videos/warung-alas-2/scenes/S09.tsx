import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, PUCAT, Pojok } from "../../warung-alas-1/tokoh";
import { Tirai } from "../tokoh";

export const S09: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a; const k = ramp(t, b, b + 1.1);
  return (
    <Panggung amb="#171a32" bloom={0.32} from={[135, 246, 1.2]} to={[135, 256, 1.04]} sinar={[{ x: 60, y: 220, r: 260, c: BOHLAM, i: 0.55 + k * 0.45, fl: 0.06 }, { x: 170, y: 20, r: 230, c: PUCAT, i: 0.7 * (1 - k) }]} depan={<Par d={1.2}><Tirai x={196} y={ramp(t, b, b + 1.1, 236, -40)} w={90} n={18} /></Par>}>
      <Par d={0.6}><Pojok /></Par><Par><Bagas x={128} y={596} s={2.05} eyes="closed" noBlink brow="sad" mouth="sad" head={osc(t, 0.14, 1 - k)} la={[40, -132]} ra={[-40, 132]} /></Par>
    </Panggung>
  );
};
