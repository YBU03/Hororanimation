import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { DINGIN, Mesin, Pabrik, Wati } from "../tokoh";

export const S30: React.FC = () => {
  const { t } = useShot();
  return (
    <Panggung amb="#1e2836" bloom={0.4} from={[135, 262, 1.03]} to={[135, 246, 1.22]} sinar={[{ x: 135, y: 260, r: 200, c: DINGIN, i: 0.9 }, { x: 120, y: 360, r: 110, c: BOHLAM, i: 0.6 }]}>
      <Par d={0.8}><Pabrik jalan={0} nyala={() => 0.08} jam={3} /></Par><Par><Wati pucat x={138} y={484} s={1.34} eyes="half" brow="sad" mouth="sad" look={[-1, 2]} head={7 + osc(t, 3, 1)} la={[-14, -50]} ra={[14, 50]} />{t > 1 && <path d={`M122 ${258 + ramp(t, 1, 3) * 22} q-3 6 0 8 q4 -2 0 -8Z`} fill="#dff0ff" />}<Mesin x={135} y={410} s={1.3} jalan={0} lampu={0.8} kain="#e6e2d6" /></Par>
    </Panggung>
  );
};
