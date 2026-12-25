import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Hutan } from "../../warung-alas-1/tokoh";
import { AYU, Ayu, Meja } from "../tokoh";

export const S10: React.FC = () => {
  const { t, line } = useShot(); const a = line(0).a + 1.05; const o = t < a ? 0 : t < a + 0.3 ? ramp(t, a, a + 0.12) * 0.5 : t < a + 0.42 ? 0.06 : ramp(t, a + 0.42, a + 0.75, 0.06, 1); const h = o * 330;
  return (
    <Panggung amb="#1c1932" bloom={0.36} from={[135, 250, 1.02]} to={[135, 236, 1.2]} sinar={[{ x: 135, y: 150, r: 240, c: BOHLAM, i: 0.75, fl: 0.06 }, { x: 135, y: 250, r: 190, c: AYU, i: 0.65 }]} depan={<g><path d={`M-20 -20 H290 V${240 - h * 0.7} Q135 ${240 - h} -20 ${240 - h * 0.7}Z`} fill="#030203" /><path d={`M-20 500 H290 V${240 + h * 0.7} Q135 ${240 + h} -20 ${240 + h * 0.7}Z`} fill="#030203" /></g>}>
      <Hutan /><Par><Ayu x={135} y={478} s={1.42} look={[0, 0.5]} senyum={0.25} /><Meja y={392} /></Par>
    </Panggung>
  );
};
