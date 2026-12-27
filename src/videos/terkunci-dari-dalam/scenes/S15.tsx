import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LAMPU, Ratna, Ruang, Tetes } from "../tokoh";

export const S15: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).a + 1, line(0).a + 3.4);
  return (
    <Panggung amb="#241d17" bloom={0.36} shake={0.4} from={[135, 244, 1.1]} to={[135, 226, 1.66]} sinar={[{ x: 135 + osc(t, 2.2, 26), y: 190, r: 200, c: LAMPU, i: 1 }, { x: 20, y: 320, r: 160, c: "#ff3a2a", i: 0.15 + k * 0.4 }]}>
      <Par d={0.6}><Ruang lemari={0.14} ayun={osc(t, 2.2, 5)} /></Par><Par><Ratna x={135} y={590} s={1.95} eyes="wide" noBlink brow="up" mouth={t < 1.4 ? "open" : "flat"} look={[t < 1.6 ? 0 : osc(t, 1.3, 2.4), 0]} head={osc(t, 2.4, 1.5)} /><Tetes x={176} y={206 + k * 26} s={1.3} o={ramp(t, 1.6, 2)} /></Par>
    </Panggung>
  );
};
