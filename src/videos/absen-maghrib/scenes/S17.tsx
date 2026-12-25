import React from "react";
import { Ibu, Par, Room, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung, Rim } from "../../suara-bapak/cahaya";
import { LAMPU, NILA, Sosok } from "../tokoh";

export const S17: React.FC = () => {
  const { t, talk } = useShot();
  const I = <Ibu x={135} y={612} s={2.25} eyes="open" brow="sad" look={[-0.6, 1]} mouth="flat" talk={talk("Ibu")} head={-3} />;
  return (
    <Panggung amb="#171a2c" bloom={0.32} from={[135, 250, 1.02]} to={[135, 232, 1.16]} sinar={[{ x: 262, y: 220, r: 240, c: LAMPU, i: 1, fl: 0.08 }, { x: 0, y: 260, r: 210, c: NILA, i: 0.6 }]} rim={<Par><Rim id="r17a" c="#ffd9a0" dx={-2.4} o={0.7}>{I}</Rim></Par>} depan={<Par d={1.25}><path d="M135 -200 V700 M-100 250 H380" stroke="#120d0b" strokeWidth="9" opacity=".9" /><path d="M20 -100 L110 -100 L20 320Z M190 250 L250 250 L170 640 H110Z" fill="#cfe0ff" opacity=".07" /></Par>}>
      <Par d={0.7}><Room night /><Sosok x={226} y={420} s={0.7} senyum={ramp(t, 1.4, 3) * 0.9} head={-10} opacity={0.9} /></Par><Par>{I}</Par>
    </Panggung>
  );
};
