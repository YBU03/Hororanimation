import React from "react";
import { Fog, Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { BULAN, RACUN, Peniru, Kebun } from "../tokoh";

export const S18: React.FC = () => {
  const { t } = useShot();
  return (
    <Panggung amb="#131b38" bloom={0.42} from={[135, 262, 1.02]} to={[135, 278, 1.44]} sinar={[{ x: 135, y: 290, r: 150, c: RACUN, i: 0.85 }, { x: 60, y: 90, r: 260, c: BULAN, i: 0.6 }, { x: 135, y: 480, r: 160, c: BOHLAM, i: 0.6 }]} depan={<Fog y={420} o={0.4} c="#8ea0d8" alas />}>
      <Par><Kebun /><Peniru x={135} y={410} s={0.72} senyum={0} mouth="smile" eyes="open" head={6} la={[2, 2]} ra={[-2, -2]} look={[0, 0]} opacity={ramp(t, 0.1, 0.8)} /></Par>
    </Panggung>
  );
};
