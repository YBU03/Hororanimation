import React from "react";
import { Fog, Par, osc, useShot, walk } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BULAN, Laras, Kebun } from "../tokoh";

export const S25: React.FC = () => {
  const { q, t } = useShot(); const w = walk(q, 2.1, 38);
  return (
    <Panggung amb="#141c3a" bloom={0.4} shake={2.4} from={[135, 262, 1.04]} to={[135, 256, 1.16]} sinar={[{ x: 140, y: 270, r: 200, c: BULAN, i: 0.95 }]} depan={<Fog y={440} o={0.3} c="#8ea0d8" alas />}>
      <Kebun laju={300} /><Par><Laras x={136 + osc(t, 1, 8)} y={452 - Math.abs(osc(t, 0.48, 6))} s={1.26} eyes="wide" noBlink brow="sad" mouth="open" look={[2.6, 0]} head={7} lean={9} ll={w.ll} rl={w.rl} la={[60, -70]} ra={[-60, 70]} /></Par><Kebun laju={300} depan />
    </Panggung>
  );
};
