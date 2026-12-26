import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { BULAN, Laras, Kebun } from "../tokoh";

export const S14: React.FC = () => {
  const { t, talk, line } = useShot(); const k = ramp(t, line(1).a - 0.2, line(1).a + 0.6);
  return (
    <Panggung amb="#30283a" bloom={0.34} from={[135, 250, 1.06]} to={[135, 236, 1.36]} sinar={[{ x: 30, y: 200, r: 240, c: BOHLAM, i: 0.95 - k * 0.45 }, { x: 250, y: 260, r: 180, c: BULAN, i: 0.4 + k * 0.4 }]}>
      <Par d={0.7}><Kebun /></Par><Par><Laras x={138} y={590} s={1.95} eyes={k > 0.5 ? "half" : "open"} noBlink brow="sad" mouth="sad" talk={talk("Laras")} look={[t < 0.6 ? -2 : 3.4, t < 0.6 ? 0 : 1.6]} head={5 + k * 5} />{k > 0.2 && <path d={`M116 ${254 + k * 32} q-4 8 0 11 q5 -3 0 -11Z`} fill="#d8ecf6" />}</Par>
    </Panggung>
  );
};
