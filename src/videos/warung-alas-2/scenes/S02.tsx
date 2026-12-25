import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, PUCAT, Pojok } from "../../warung-alas-1/tokoh";

export const S02: React.FC = () => {
  const { t, dur } = useShot(); const u = ramp(t, 0.1, dur - 0.5);
  return (
    <Panggung amb="#161a34" bloom={0.32} from={[135, 236, 1.2]} to={[135, 226, 1.46]} sinar={[{ x: 30, y: 200, r: 230, c: BOHLAM, i: 0.8, fl: 0.08 }, { x: 170, y: 10, r: 240, c: PUCAT, i: 0.35 + u * 0.5 }]}>
      <Par d={0.6}><Pojok /></Par><Par><Bagas x={128} y={604} s={2.2} eyes="wide" noBlink brow="sad" mouth="open" look={[u * 1.5, 2 - u * 6]} head={osc(t, 0.14, 0.9) - u * 4} /></Par>
    </Panggung>
  );
};
