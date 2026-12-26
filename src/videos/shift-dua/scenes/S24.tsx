import React from "react";
import { Fog, Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { DINGIN, Gang, Pabrik, Sari, Wati } from "../tokoh";

export const S24: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a - 0.25; const k = ramp(t, b + 0.9, b + 1.8);
  if (t < b) return (
    <Panggung amb="#222e36" bloom={0.32} from={[135, 246, 1.1]} to={[135, 232, 1.44]} sinar={[{ x: 135, y: 200, r: 230, c: DINGIN, i: 0.9 }]}>
      <Par d={0.7}><Pabrik jalan={0} nyala={() => 0.2} /></Par><Par><Sari x={135} y={590} s={1.95} eyes="wide" noBlink brow="sad" mouth="open" look={[0, 0]} head={osc(t, 0.3, 0.8)} /></Par>
    </Panggung>
  );
  return (
    <Panggung amb="#181f3a" bloom={0.42} from={[128, 262, 1.04]} to={[206, 214, 1.62]} sinar={[{ x: 132, y: 240, r: 130, c: DINGIN, i: 0.7 * (1 - k * 0.6) }, { x: 236, y: 220, r: 90 + k * 70, c: "#ffd76a", i: 0.25 + k * 0.75 }]} depan={<Fog y={410} o={0.3} c="#8ea0d8" alas />}>
      <Par><Gang bendera={1} /><Wati pucat x={132} y={402} s={0.98} la={[2, 2]} ra={[-2, -2]} eyes="open" head={0} opacity={1 - k * 0.55} look={[2, 0]} /></Par>
    </Panggung>
  );
};
