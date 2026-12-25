import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Bagas, Karso, PUCAT, Pojok } from "../../warung-alas-1/tokoh";
import { Jatuh, Siluet } from "../tokoh";

export const S03: React.FC = () => {
  const { t, line } = useShot(); const h = line(0).a + 0.85; const k = ramp(t, h, h + 0.3);
  return (
    <Panggung amb="#1a1620" bloom={0.32} shake={t > h && t < h + 0.25 ? 6 : 0} from={[135, 262, 1.02]} to={[150, 262, 1.2]} sinar={[{ x: 135, y: 250, r: 290, c: "#ffac52", i: 0.95, fl: 0.1 }, { x: 206, y: 330, r: 120, c: PUCAT, i: k * 0.7 }]}>
      <Par><Pojok /><Siluet dx={-6} dy={-134} s={1.3} o={0.72} b={1}><Bagas handuk={false} x={74} y={446} s={1.12} shadow={false} /></Siluet><Jatuh x={70} y={446} w={34} l={60} o={0.5} /><Bagas handuk={false} x={74} y={446} s={1.12} eyes="wide" noBlink brow="sad" mouth="open" look={[4, 2]} /><Karso x={194} y={446} s={1.12} eyes="half" noBlink mouth="smile" look={[-3, 0]} head={-4} /><g opacity={k * 0.9} stroke="#dfeaff" strokeWidth="1.8" fill="none"><ellipse cx={194} cy={449} rx={50 + osc(t, 1, 1.5)} ry={11} strokeDasharray="6 5" /></g></Par>
    </Panggung>
  );
};
