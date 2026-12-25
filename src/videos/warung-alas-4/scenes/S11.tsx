import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Bagas, Karso, PUCAT, Pojok } from "../../warung-alas-1/tokoh";
import { Jatuh, Siluet } from "../tokoh";

export const S11: React.FC = () => {
  const { t, line } = useShot(); const a = ramp(t, line(0).a + 0.6, line(0).b + 0.1), b = 1 - ramp(t, line(1).a + 0.5, line(1).b + 0.1); const h = t > line(1).b && t < line(1).b + 0.25;
  return (
    <Panggung amb="#1c1822" bloom={0.32} shake={h ? 6 : 0} from={[146, 262, 1.04]} to={[118, 262, 1.1]} sinar={[{ x: 135, y: 250, r: 290, c: "#ffac52", i: 0.95, fl: 0.1 }, { x: 60, y: 250, r: 160, c: PUCAT, i: (1 - b) * 0.55 }]}>
      <Par><Pojok />{a > 0 && <><Siluet dx={-62} dy={-134} s={1.3} o={0.75 * a} b={1}><Karso x={194} y={446} s={1.12} /></Siluet><Jatuh x={192} y={446} w={34} l={60} o={0.55 * a} /></>}{b > 0 && <><Siluet dx={-24} dy={-134} s={1.3} o={0.75 * b} b={1}><Bagas handuk={false} x={74} y={446} s={1.12} shadow={false} /></Siluet><Jatuh x={70} y={446} w={34} l={60} o={0.55 * b} /></>}
        <Bagas handuk={false} shadow={false} x={74} y={446} s={1.12} eyes="wide" noBlink brow="sad" mouth="open" look={[t < line(1).a ? 4 : -1, t < line(1).a ? 1 : 4]} head={t < line(1).a ? 3 : 8} la={[20, -30]} ra={[-20, 30]} /><Karso x={194} y={446} s={1.12} eyes="happy" noBlink mouth="smile" look={[3, 2]} head={4} /></Par>
    </Panggung>
  );
};
