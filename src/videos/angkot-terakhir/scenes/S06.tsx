import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { HPB, LayarHP } from "../tokoh";

export const S06: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a - 0.1; const g = osc(t, 0.07, 1.4); const n = t > b;
  return (
    <Panggung amb="#0f1626" bloom={0.42} shake={n && t < b + 0.25 ? 8 : 0} from={[135, 236, n ? 1.25 : 1.02]} to={[135, 222, n ? 1.5 : 1.14]} sinar={[{ x: 135, y: 200, r: n ? 190 : 230, c: HPB, i: 1 }]}>
      <Par d={0.6}><rect x={-250} y={-250} width={800} height={900} fill="#6e3a34" /></Par><Par><LayarHP x={135 + g} y={212} s={1.22} r={2 + g * 0.5} nama="Rumah" bat={52} tangan="#5b6b7a" kulit="#94a5a0" /></Par>
    </Panggung>
  );
};
