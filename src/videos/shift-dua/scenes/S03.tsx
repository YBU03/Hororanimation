import React from "react";
import { Easing } from "remotion";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { SENJA } from "../../warung-alas-1/tokoh";
import { Jalan } from "../../angkot-terakhir/tokoh";
import { Motor, Sari } from "../tokoh";

export const S03: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0, 4.2, 0, 1, Easing.out(Easing.quad)); const g = osc(t, 0.2, 0.8);
  return (
    <Panggung amb="#4a2c30" bloom={0.46} from={[135, 262, 1.02]} to={[135, 256, 1.12]} sinar={[{ x: 40, y: 190, r: 300, c: SENJA, i: 0.95 }, { x: 135, y: 330, r: 80 + k * 130, c: "#ffe9b0", i: 0.8 }]}>
      <Jalan senja={1} laju={0.7} /><Par><Motor x={135} y={318 + k * 116 + g} s={0.3 + k * 0.86} isi={<Sari x={0} y={-8} s={1} la={[34, -34]} ra={[-34, 34]} eyes="open" mouth="smile" look={[-1, 0]} />} /></Par>
    </Panggung>
  );
};
