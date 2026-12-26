import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BULAN, RACUN, Peniru, Kamar } from "../tokoh";

export const S24: React.FC = () => {
  const { t, line } = useShot(); const h = line(0).a - 0.12; const n = t > h;
  return (
    <Panggung amb={n ? "#0e1626" : "#0f172e"} bloom={0.36} shake={n && t < h + 0.45 ? 11 : 0.3} from={n ? [135, 222, 1.5] : [176, 250, 1.3]} to={n ? [135, 214, 2.1] : [180, 246, 1.36]} sinar={n ? [{ x: 135, y: 200, r: 210, c: RACUN, i: 1 }] : [{ x: 176, y: 250, r: 150, c: BULAN, i: 0.9 }]}>
      {n ? <><Par d={0.7}><Kamar /></Par><Par><Peniru x={135} y={590} s={1.95} eyes="wide" mata={1} senyum={1} head={osc(t, 0.12, 2) + 16} /></Par></> : <Par><Kamar /><Peniru back diri id="a24" x={184} y={388} s={0.84} head={0} la={[2, 2]} ra={[-2, -2]} /></Par>}
    </Panggung>
  );
};
