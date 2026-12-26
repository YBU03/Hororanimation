import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BULAN, Peniru, Kamar } from "../tokoh";

export const S01: React.FC = () => {
  const { t } = useShot();
  return (
    <Panggung amb="#101830" bloom={0.36} from={[150, 250, 1.08]} to={[176, 236, 1.5]} sinar={[{ x: 176, y: 250, r: 170, c: BULAN, i: 0.95, fl: 0.03 }, { x: 60, y: 160, r: 110, c: BULAN, i: 0.6 }]}>
      <Par><Kamar /><Peniru back diri id="a1" x={178} y={400} s={0.94} head={osc(t, 1.05, 5)} la={[2, 2]} ra={[-2, -2]} /></Par>
    </Panggung>
  );
};
