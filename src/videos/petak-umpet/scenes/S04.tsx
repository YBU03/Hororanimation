import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BULAN, RACUN, Peniru, Kamar } from "../tokoh";

export const S04: React.FC = () => {
  const { t, line } = useShot(); const h = line(0).a + 0.45; const n = t > h;
  return (
    <Panggung amb="#101a2c" bloom={0.36} shake={n && t < h + 0.25 ? 7 : 0.4} from={[135, 246, n ? 1.2 : 1.06]} to={[135, 232, n ? 1.5 : 1.14]} sinar={[{ x: 135, y: 210, r: 220, c: n ? RACUN : BULAN, i: 0.95 }]}>
      <Par d={0.7}><Kamar /></Par><Par><Peniru back={!n} x={135} y={590} s={1.95} senyum={n ? ramp(t, h + 0.4, h + 0.9) : 0} head={n ? 9 : -6} look={[0, 0]} eyes="wide" /></Par>
    </Panggung>
  );
};
