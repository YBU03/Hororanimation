import React from "react";
import { Ibu, Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { RACUN, Peniru, Teras } from "../tokoh";

export const S19: React.FC = () => {
  const { t, talk, line } = useShot(); const k = ramp(t, line(1).b - 0.2, line(1).b + 0.4);
  return (
    <Panggung amb="#3a2a30" bloom={0.4} from={[135, 262, 1.04]} to={[128, 216, 1.36]} sinar={[{ x: 100, y: 220, r: 210, c: BOHLAM, i: 1 - k * 0.4 }, { x: 190, y: 240, r: 130, c: RACUN, i: 0.2 + k * 0.7 }]}>
      <Par><Teras buka={1} /></Par><Par><Peniru x={168} y={478} s={1.14} eyes={k > 0.3 ? "wide" : "closed"} senyum={k} head={10} la={[60, -60]} ra={[-10, -10]} look={[0, 0]} /><Ibu x={104} y={496} s={1.4} eyes="closed" noBlink brow="sad" mouth="open" talk={talk("Ibu")} head={9} ra={[-52, -34]} />{t > 0.5 && <path d={`M96 ${268 + ramp(t, 0.5, 2.6) * 30} q-3 6 0 8 q4 -2 0 -8Z`} fill="#d8ecf6" />}</Par>
    </Panggung>
  );
};
