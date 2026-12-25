import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { ALAS, Aturan, BOHLAM, Bagas, Pojok } from "../tokoh";

export const S22: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a; const k = ramp(t, b - 0.2, b + 0.5);
  return (
    <Panggung amb="#2c2430" bloom={0.3} from={[135, 256, 1.02]} to={[146, 244, 1.18]} sinar={[{ x: 170, y: 140, r: 270, c: BOHLAM, i: 1, fl: 0.05 }, { x: 0, y: 330, r: 170, c: ALAS, i: 0.5 }]}>
      <Par d={0.85}><Pojok /></Par><Par><Aturan x={190} y={200} s={0.62} r={7 - k * 7} /><Bagas x={76} y={562} s={1.8} eyes={k > 0.5 ? "half" : "wide"} brow="sad" mouth="flat" look={[3.6, -1.4]} head={7 + k * 3} ra={[-96 - osc(t, 1.4, 2), -40]} /></Par>
    </Panggung>
  );
};
