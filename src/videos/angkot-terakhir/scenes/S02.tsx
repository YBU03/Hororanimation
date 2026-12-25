import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { SENJA } from "../../warung-alas-1/tokoh";
import { HPB, Jalan, Rani } from "../tokoh";

export const S02: React.FC = () => {
  const { t, talk } = useShot(); const k = ramp(t, 0.9, 1.4);
  return (
    <Panggung amb="#3c2630" bloom={0.34} from={[135, 246, 1.04]} to={[135, 238, 1.18]} sinar={[{ x: 20, y: 190, r: 280, c: SENJA, i: 1 }, { x: 160, y: 380, r: 150, c: HPB, i: 0.8 * (1 - k) }]}>
      <Jalan senja={1} /><Par><Rani x={135} y={590} s={2} eyes="half" noBlink brow="mad" mouth="flat" talk={talk("Rani")} look={[k * 3.6, 2.6 - k * 3]} head={-4 + k * 8} /></Par>
    </Panggung>
  );
};
