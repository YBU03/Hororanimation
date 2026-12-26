import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, SENJA } from "../../warung-alas-1/tokoh";
import { Laras, Banyu, Kebun } from "../tokoh";

export const S34: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0, 0.6);
  return (
    <Panggung amb="#80583f" bloom={0.46} from={[135, 262, 1.06]} to={[135, 276, 1.2]} sinar={[{ x: 135, y: 200, r: 320, c: SENJA, i: 0.95 }, { x: 135, y: 390, r: 190, c: BOHLAM, i: 0.8 }]}>
      <Par d={0.8}><Kebun senja={1} /></Par><Par><Laras back x={96} y={466} s={1.24} ra={[-24 - k * 4, -4]} head={5} /><Banyu back x={176} y={470} s={0.96} la={[40 + k * 4, 6]} head={-7 + osc(t, 1.4, 2)} /></Par>
    </Panggung>
  );
};
