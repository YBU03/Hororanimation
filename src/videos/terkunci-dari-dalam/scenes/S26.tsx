import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LAMPU, LALU, YogaKecil, Dito, Ruang } from "../tokoh";

export const S26: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).a + 1.5, line(0).a + 2.5);
  return (
    <Panggung amb="#2a2018" bloom={0.4} from={[135, 262, 1.04]} to={[135, 250, 1.16]} sinar={[{ x: 135 - k * 66, y: 280, r: 170, c: LAMPU, i: 1 }, { x: 204, y: 280, r: 150, c: LALU, i: k }]}>
      <Par d={0.8}><Ruang lemari={0.9} isi={<path d="M-40 -186 L-46 -60 H-18 L-24 -186Z" fill="#33496a" />} /></Par><Par><Dito x={135 - k * 62} y={486} s={1.34} eyes="open" noBlink brow="sad" mouth="flat" look={[0, 0]} la={[4, 2]} ra={[-4, -2]} /><YogaKecil x={204} y={486} s={1.34} opacity={k * 0.92} eyes="open" noBlink brow="sad" mouth="flat" look={[0, 0]} la={[4, 2]} ra={[-4, -2]} /></Par>
    </Panggung>
  );
};
