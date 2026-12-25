import React from "react";
import { Par, Tx, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, PUCAT, Pojok, Rambut } from "../tokoh";

export const S24: React.FC = () => {
  const { t, dur, line } = useShot(); const e = line(0).b; const u = ramp(t, e + 0.1, dur - 0.35, 0, 1, (n) => n); const d = ramp(t, e - 0.3, dur - 0.3);
  return (
    <Panggung amb="#141830" bloom={0.32} redup={ramp(t, dur - 0.26, dur - 0.2)} from={[135, 250, 1.02]} to={[135, 226, 1.3]} sinar={[{ x: 30, y: 200, r: 240, c: BOHLAM, i: 0.85 - d * 0.35, fl: 0.08 }, { x: 180, y: 20, r: 230, c: PUCAT, i: 0.25 + d * 0.6 }]} depan={<><g transform={`translate(135 ${t < e + 0.05 ? ramp(t, 0.05, 0.3, 580, 432) : ramp(t, e + 0.05, e + 0.35, 432, 580)}) rotate(-1.5)`}><path filter="url(#cut)" d="M-104 -20 L103 -23 L106 20 L-102 22Z" fill="#e6d8b2" /><Tx x={0} y={6} s={15} w={900} c="#7a2a20">4. Jangan mendongak</Tx></g><Rambut x={176} y={-20 + d * 128} s={1.05} /></>}>
      <Par d={0.6}><Pojok /></Par><Par><Bagas x={128} y={604} s={2.2} eyes="wide" noBlink brow="sad" mouth="flat" look={[u * 2, 2 - u * 8]} head={osc(t, 0.15, 0.7) - u * 5} /></Par>
    </Panggung>
  );
};
