import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { DINGIN, Gang, Motor, Sari, Wati } from "../tokoh";

export const S07: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0.1, 0.9);
  return (
    <Panggung amb="#1c2444" bloom={0.44} from={[135, 262, 1.04]} to={[140, 250, 1.18]} sinar={[{ x: 135, y: 400, r: 200, c: "#ffe9b0", i: 0.85 }, { x: 190, y: 200, r: 170, c: DINGIN, i: 0.8 }, { x: 60, y: 200, r: 170, c: BOHLAM, i: 0.45 }]}>
      <Par d={0.7}><Gang bendera={1} /></Par><Par><Motor x={128} y={452} s={1.3} isi={<><g transform={`translate(${60 - k * 26} ${-26})`}><Wati pucat x={0} y={0} s={0.98} eyes="open" look={[-1, 0]} head={-3} shadow={false} /></g><Sari x={-10} y={-6} s={1} la={[34, -34]} ra={[-34, 34]} brow="up" look={[3.2, 0]} head={5} /></>} /></Par>
    </Panggung>
  );
};
