import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { SENJA } from "../../warung-alas-1/tokoh";
import { HPB, Jalan, LayarHP } from "../tokoh";

export const S01: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a - 0.1; const c = t > b; const p = ramp(t, b - 0.35, b - 0.02); const g = c ? 0 : osc(t, 0.07, 1.6);
  return (
    <Panggung amb="#3a2430" bloom={0.42} shake={c && t < b + 0.2 ? 6 : 0} from={[135, 236, 1.02]} to={[135, 216, 1.2]} sinar={[{ x: 30, y: 180, r: 280, c: SENJA, i: 0.9 }, { x: 135, y: 200, r: 170, c: HPB, i: 0.85 }]}>
      <Jalan senja={1} /><Par><LayarHP x={135 + g} y={212} s={1.22} r={-3 + g * 0.5} nama="Ibu" mode={c ? "lewat" : "panggil"} n={7} bat={9} /><g filter="url(#cut)" transform={`translate(${230 - p * 58} ${470 - p * 138 + (c ? ramp(t, b, b + 0.4) * 160 : 0)}) rotate(-26)`}><path d="M-20 40 L-26 320 H36 L26 40Z" fill="#c9772e" /><path d="M-20 44 Q-26 10 -12 -4 L-8 -26 Q0 -36 8 -26 L12 -4 Q26 10 20 44Z" fill="#b98253" /></g></Par>
    </Panggung>
  );
};
