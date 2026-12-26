import React from "react";
import { Par, osc, useShot, walk } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { SENJA } from "../../warung-alas-1/tokoh";
import { BULAN, Laras, Kebun } from "../tokoh";

export const S12: React.FC = () => {
  const { q, t } = useShot(); const w = walk(q, 2.1, 38);
  return (
    <Panggung amb="#1c2648" bloom={0.4} shake={2.2} from={[135, 262, 1.04]} to={[135, 262, 1.14]} sinar={[{ x: 150, y: 280, r: 210, c: BULAN, i: 0.9 }, { x: 260, y: 200, r: 160, c: SENJA, i: 0.4 }]}>
      <Kebun laju={260} /><Par><Laras x={142 + osc(t, 1.1, 8)} y={452 - Math.abs(osc(t, 0.48, 6))} s={1.24} eyes="wide" noBlink brow="sad" mouth="open" look={[2.6, 0]} head={7} lean={8} ll={w.ll} rl={w.rl} la={[60, -70]} ra={[-60, 70]} /></Par><Kebun laju={260} depan />
    </Panggung>
  );
};
