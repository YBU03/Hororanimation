import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Hutan } from "../../warung-alas-1/tokoh";
import { AYU, Ayu } from "../tokoh";

export const S11: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a;
  return (
    <Panggung amb="#201a34" bloom={0.38} from={[135, 218, 1.08]} to={[140, 262, 1.24]} sinar={[{ x: 60, y: 170, r: 240, c: BOHLAM, i: 0.8, fl: 0.04 }, { x: 220, y: 220, r: 210, c: AYU, i: 0.75 }]}>
      <Hutan /><Par><Ayu x={135} y={600} s={2.15} eyes={t > b ? "half" : "open"} look={[0, 0]} head={-6 + ramp(t, 0, 3) * 11} senyum={ramp(t, 0.6, 3) * 0.6} /></Par>
    </Panggung>
  );
};
