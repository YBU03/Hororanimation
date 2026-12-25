import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Pojok } from "../../warung-alas-1/tokoh";
import { AYU, Meja, Punggung, Teko } from "../tokoh";

export const S17: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a; const k = ramp(t, b, b + 1.5);
  if (t < b - 0.1) return (
    <Panggung amb="#1a1a30" bloom={0.32} from={[135, 236, 1.2]} to={[135, 242, 1.32]} sinar={[{ x: 60, y: 190, r: 240, c: BOHLAM, i: 0.9, fl: 0.08 }, { x: 240, y: 130, r: 180, c: AYU, i: 0.6 }]}>
      <Par d={0.6}><Pojok /></Par><Par><Bagas x={130} y={604} s={2.2} eyes="half" noBlink brow="sad" mouth="flat" look={[1, 3]} head={5 + osc(t, 0.15, 0.7)} /></Par>
    </Panggung>
  );
  return (
    <Panggung amb="#1d1b34" bloom={0.36} from={[135, 250, 1.04]} to={[135, 262, 1.42]} sinar={[{ x: 40, y: 180, r: 230, c: BOHLAM, i: 0.8, fl: 0.06 }, { x: 140, y: 270, r: 180, c: AYU, i: 0.5 + k * 0.5 }]}>
      <Par d={0.6}><Pojok /></Par><Par><Meja y={352} /><Teko x={130} y={354} s={1.6}><Punggung x={0} y={-17 + k * 2} s={0.33 + k * 0.02} buka={k} /></Teko></Par>
    </Panggung>
  );
};
