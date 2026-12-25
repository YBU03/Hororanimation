import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { HPB, Kabin, MATI, Rani } from "../tokoh";

export const S08: React.FC = () => {
  const { t, talk, line } = useShot(); const v = talk("Rani"); const k = Math.max(0, osc(t, 0.3, 1)) * (t > line(0).a - 0.2 ? 1 : 0);
  return (
    <Panggung amb="#1a2830" bloom={0.32} shake={1.5} from={[135, 250, 1.04]} to={[135, 240, 1.16]} sinar={[{ x: 100, y: 180, r: 260, c: MATI, i: 0.9, fl: 0.14 }, { x: 260, y: 400, r: 160, c: HPB, i: 0.5 }]}>
      <Par d={0.7}><Kabin laju={1.6} /></Par><Par><Rani x={128} y={590} s={1.95} eyes="wide" noBlink brow="sad" mouth="open" talk={v} look={[3.6, -1]} head={5} ra={[-150 - k * 6, -14 - k * 10]} /></Par>
    </Panggung>
  );
};
