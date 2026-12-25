import React from "react";
import { Ibu, Par, Room, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Intip, Kursi, LAMPU, Meja, SOSOK, Sosok } from "../tokoh";

export const S16: React.FC = () => {
  const { t, q, line } = useShot(); const f = ramp(osc(q, 1.6, 1), -0.6, 0.8); const z = ramp(t, line(0).a + 1.9, line(0).a + 2.2);
  return (
    <Panggung amb="#241b1c" bloom={0.36} from={[135, 246, 1]} to={[146, 250, 1.24]} sinar={[{ x: 135, y: 170, r: 220, c: LAMPU, i: 1, fl: 0.08 }, { x: 170, y: 300, r: 100, c: SOSOK, i: z * 0.7 }]} depan={<Intip c="#090a12" />}>
      <Par><Room night /><path d="M135 -200 V124" stroke="#2a2018" strokeWidth="2" /><path d="M112 140 Q135 108 158 140Z" fill="#7a3f2a" filter="url(#sh)" /><circle cx={135} cy={142} r={7} fill="#fff0c0" />
        <Kursi x={178} y={410} s={0.94} /><Sosok x={178} y={420} s={0.8} senyum={z * 0.9} mouth="open" look={[z ? 0 : -4, 0]} head={z ? 9 : -5} la={[12, -50]} ra={[-12, 50]} /><Meja x={150} y={356} w={130} /><Ibu x={92} y={424} s={0.94} eyes="happy" mouth="smile" look={[3, 0]} head={5} ra={[-62 - f * 14, -14 - f * 12]} hold={<path d="M0 6 L26 -6 M24 -10 q10 -3 9 3 q-6 5 -10 1Z" stroke="#d9d9d2" strokeWidth="2.2" fill="#f4efdf" />} /></Par>
    </Panggung>
  );
};
