import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BULAN, Laras, Kebun } from "../tokoh";

export const S27: React.FC = () => {
  const { t, talk } = useShot(); const T = (x: number, o: number) => { const u = (t * 0.7 + o) % 1; return <path d={`M${x} ${250 + u * 52} q-4 8 0 11 q5 -3 0 -11Z`} fill="#d8ecf6" opacity={1 - u * 0.4} />; };
  return (
    <Panggung amb="#1c2446" bloom={0.36} from={[135, 250, 1.06]} to={[135, 238, 1.3]} sinar={[{ x: 100, y: 200, r: 240, c: BULAN, i: 1 }]}>
      <Par d={0.7}><Kebun /></Par><Par><Laras x={135} y={590} s={1.95} eyes="half" noBlink brow="sad" mouth="sad" talk={talk("Laras")} look={[0, 3]} head={6 + osc(t, 0.36, 1)} /><path d="M92 288 q8 5 16 -2 M160 276 q7 6 14 0" stroke="#4a3020" strokeWidth="5" fill="none" opacity=".5" />{T(112, 0)}{T(158, 0.45)}{T(112, 0.55)}</Par>
    </Panggung>
  );
};
