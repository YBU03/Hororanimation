import React from "react";
import { Par, osc, ramp, useShot, walk } from "../../pasar-surup/kit";
import { Panggung, Pohon } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Hutan, Karso, SENJA } from "../tokoh";

export const S06: React.FC = () => {
  const { t, q } = useShot(); const w = walk(q, 2, 34);
  return (
    <Panggung amb="#2b1c34" bloom={0.36} from={[135, 262, 1.04]} to={[142, 286, 1.2]} sinar={[{ x: 136, y: 330, r: 240, c: SENJA, i: 0.95 - ramp(t, 0, 3) * 0.5 }, { x: 40, y: 470, r: 160, c: BOHLAM, i: 0.7 }]} depan={<Par d={1.5}><Pohon x={-20} w={56} c="#07050a" seed="d4" /></Par>}>
      <Hutan m="dusk" jalan /><Par d={0.8}><Karso back x={146 + osc(t, 3, 3)} y={452 - t * 20 + w.bob} s={0.86 - t * 0.17} ll={w.ll} rl={w.rl} la={w.la} ra={w.ra} head={t > 1.7 && t < 2.3 ? 9 : 0} /></Par>
      <Par d={1.15}><Bagas x={70} y={600} s={1.5} back head={6} /></Par>
    </Panggung>
  );
};
