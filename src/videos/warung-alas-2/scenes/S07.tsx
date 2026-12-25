import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, PUCAT, Pojok } from "../../warung-alas-1/tokoh";

export const S07: React.FC = () => {
  const { t } = useShot();
  return (
    <Panggung amb="#1a1730" bloom={0.34} from={[135, 238, 1.24]} to={[135, 230, 1.44]} sinar={[{ x: 60, y: 220, r: 230, c: BOHLAM, i: 0.8 }, { x: 230, y: 90, r: 170, c: PUCAT, i: 0.5 }]}>
      <Par d={0.6}><Pojok /></Par><Par><Bagas x={132} y={604} s={2.2} eyes="wide" noBlink brow="sad" mouth="open" look={[0, 2.4]} head={osc(t, 0.16, 0.8)} /><path d={`M108 ${240 + ramp(t, 0.3, 1.3) * 34} q-4 8 0 10 q4 -2 0 -10Z`} fill="#cfe6f5" opacity={ramp(t, 0.2, 0.4)} /></Par>
    </Panggung>
  );
};
