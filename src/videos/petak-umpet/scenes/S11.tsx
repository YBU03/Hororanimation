import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { SENJA } from "../../warung-alas-1/tokoh";
import { BULAN, Laras, Kebun } from "../tokoh";

export const S11: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, 0, 2.2); const e = t > line(0).a + 0.5;
  return (
    <Panggung amb={k < 0.5 ? "#4a3040" : "#26284a"} bloom={0.4} from={[135, 250, 1.04]} to={[135, 240, 1.26]} sinar={[{ x: 230, y: 170, r: 280, c: SENJA, i: 0.9 * (1 - k * 0.75) }, { x: 70, y: 220, r: 220, c: BULAN, i: 0.25 + k * 0.6 }]}>
      <Par d={0.7}><Kebun senja={k < 0.6 ? 1 : 0} /></Par><Par><Laras x={135} y={590} s={1.92} eyes={e ? "wide" : "closed"} noBlink brow={e ? "sad" : "flat"} mouth={e ? "open" : "flat"} look={[osc(t, 1.3, 3.4), -0.6]} head={osc(t, 1.3, 3)} /></Par>
    </Panggung>
  );
};
