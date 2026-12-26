import React from "react";
import { Par, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { Mesin, NEON, Pabrik, Wati } from "../tokoh";

export const S12: React.FC = () => {
  const { t } = useShot(); const f = Math.sin(t * 27) > 0.2 || t < 1.4 ? 1 : 0.25;
  return (
    <Panggung amb="#26343a" bloom={0.36} from={[135, 262, 1.02]} to={[135, 250, 1.24]} sinar={[{ x: 135, y: 130, r: 260, c: NEON, i: 0.75 * f }, { x: 110, y: 330, r: 130, c: BOHLAM, i: 0.8 }]}>
      <Par d={0.8}><Pabrik jam={7.3} nyala={(i) => (i === 1 ? f : 1)} /></Par><Par><Wati pucat x={138} y={480} s={1.3} eyes="open" look={[0, 3]} head={3} la={[-14, -50]} ra={[14, 50]} /><Mesin x={135} y={404} s={1.3} jalan={1.1} kain="#e6e2d6" /></Par>
    </Panggung>
  );
};
