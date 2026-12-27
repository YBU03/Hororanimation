import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LAMPU, Dito, Lemari } from "../tokoh";

export const S25: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).a, line(0).a + 1.4);
  return (
    <Panggung amb="#2a2018" bloom={0.38} from={[135, 256, 1.04]} to={[150, 236, 1.26]} sinar={[{ x: 150, y: 220, r: 90 + k * 110, c: LAMPU, i: 1 }]}>
      <Par><rect x={-250} y={-250} width={800} height={1000} fill="#6e6450" /><Lemari id="s25" x={135} y={520} s={2.1} buka={0.24 + k * 0.7} isi={<><path d="M-60 -178 H60" stroke="#4a3020" strokeWidth="5" /><path d="M-46 -176 L-52 -60 H-24 L-30 -176Z M34 -176 L30 -50 H56 L50 -176Z" fill="#33496a" /><Dito x={16} y={-8} s={0.82} shadow={false} noBlink eyes="wide" brow="sad" mouth="flat" look={[0, 0]} la={[-30, -110]} ra={[30, 110]} /></>} /></Par>
    </Panggung>
  );
};
