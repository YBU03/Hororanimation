import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BULAN, Laras, Peniru, Kamar } from "../tokoh";

export const S20: React.FC = () => {
  const { t } = useShot();
  return (
    <Panggung amb="#0f172e" bloom={0.36} from={[135, 262, 1.02]} to={[166, 246, 1.36]} sinar={[{ x: 176, y: 250, r: 150, c: BULAN, i: 0.9, fl: 0.05 }, { x: 60, y: 160, r: 110, c: BULAN, i: 0.6 }]}>
      <Par><Kamar /><Peniru back diri id="a20" x={184} y={388} s={0.84} head={osc(t, 1.05, 5)} la={[2, 2]} ra={[-2, -2]} /><Laras back x={54} y={560} s={1.24} /></Par>
    </Panggung>
  );
};
