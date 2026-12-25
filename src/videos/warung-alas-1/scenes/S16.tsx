import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { ALAS, BOHLAM, Bagas, Hutan, Lampu } from "../tokoh";

export const S16: React.FC = () => {
  const { t, line } = useShot(); const a = line(0).a + 0.9; const on = t < a ? 1 : [1, 0, 1, 0, 0, 1, 0, 1, 0, 1][Math.floor((t - a) * 11) % 10]; const h = t > a + 0.35;
  return (
    <Panggung amb="#10172f" bloom={0.44} from={[135, 250, 1.02]} to={[135, 240, 1.14]} sinar={[{ x: 196, y: 150, r: 260, c: BOHLAM, i: on }, { x: 40, y: 260, r: 200, c: ALAS, i: 0.45 }]}>
      <Hutan /><Par><Lampu x={204} y={150} s={1.9} on={on} tali={90} r={osc(t, 1.1, 7)} /><Bagas x={98} y={570} s={1.85} eyes="wide" noBlink brow="sad" mouth={h ? "open" : "flat"} look={h ? [4, -3] : [-3.6, 0]} head={h ? 9 : -6} /></Par>
    </Panggung>
  );
};
