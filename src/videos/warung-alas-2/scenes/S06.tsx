import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, PUCAT, Pojok } from "../../warung-alas-1/tokoh";
import { Kunti } from "../tokoh";

export const S06: React.FC = () => {
  const { t, dur, talk } = useShot(); const v = talk("Kuntilanak"); const k = ramp(t, 0.1, dur, 0, 1, (n) => n);
  return (
    <Panggung amb="#0d1024" bloom={0.32} shake={v * 1.2} from={[135, 236, 1.02]} to={[135, 206, 1.22]} sinar={[{ x: 150, y: 120, r: 210, c: PUCAT, i: 0.7 + k * 0.3 }, { x: 10, y: 400, r: 210, c: BOHLAM, i: 0.7, fl: 0.14 }]}>
      <Par d={0.6}><Pojok /></Par><Par><Kunti x={146} y={92 + k * 58} s={1.45} talk={v} r={-5 + k * 10} tangan /></Par><Par d={1.2}><Bagas x={122} y={716} s={2} eyes="closed" brow="sad" mouth="sad" head={osc(t, 0.13, 1.2)} /></Par>
    </Panggung>
  );
};
