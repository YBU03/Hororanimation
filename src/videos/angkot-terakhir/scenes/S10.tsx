import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Depan, MATI, Sopir } from "../tokoh";

export const S10: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).a, line(0).b);
  return (
    <Panggung amb="#121d22" bloom={0.34} shake={1.2} from={[135, 250, 1.04]} to={[170, 246, 1.4]} sinar={[{ x: 135, y: 170, r: 210, c: MATI, i: 0.8, fl: 0.14 }, { x: 150, y: 220, r: 130, c: "#ffe9b0", i: 0.5 }]}>
      <Par><Depan laju={1.7} setir={osc(t, 1.7, 9)} spion={<g><rect x={98} y={121} width={74} height={24} rx={6} fill="#12161a" /><rect x={102} y={124} width={66} height={18} rx={4} fill="#3b5552" /></g>} sopir={<Sopir back x={192} y={440} s={1.12} la={[-34, -40]} ra={[30, 40]} head={-k * 3} />} /></Par>
    </Panggung>
  );
};
