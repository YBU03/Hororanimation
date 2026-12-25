import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { ALAS, Karso, Pojok } from "../../warung-alas-1/tokoh";

export const S04: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Panggung amb="#15121c" bloom={0.32} from={[135, 250, 1.02]} to={[135, 236, 1.2]} sinar={[{ x: 190, y: 330, r: 250, c: "#ff9a3c", i: 0.9, fl: 0.1 }, { x: 40, y: 170, r: 190, c: ALAS, i: 0.5 }]}>
      <Par d={0.6}><Pojok /></Par><Par><Karso x={135} y={592} s={2.1} eyes="half" noBlink brow="sad" mouth="flat" look={[t > 1.2 ? -3 : 0, t > 1.2 ? 1.6 : 0.5]} talk={talk("Mbah Karso")} head={-3 + ramp(t, 0.8, 1.8) * 6} /></Par>
    </Panggung>
  );
};
