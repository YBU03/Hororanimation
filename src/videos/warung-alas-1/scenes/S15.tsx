import React from "react";
import { Easing } from "remotion";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, PUCAT, Pocong, Pojok } from "../tokoh";

export const S15: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a, z = line(1).b + 0.05; const up = ramp(t, z, z + 0.28, 0, 1, Easing.out(Easing.quad)); const m = ramp(t, 0.1, line(0).b); const e = ramp(t, b - 0.2, b + 0.5);
  return (
    <Panggung amb="#0d1126" bloom={0.34} shake={up * 4} from={[135, 240, 1]} to={[135, 240, 1.06]} sinar={[{ x: 135, y: 236, r: 230, c: PUCAT, i: 0.4 + up * 0.5 }, { x: 0, y: 300, r: 190, c: BOHLAM, i: 0.6 - up * 0.4, fl: 0.1 }]}>
      <Par d={0.4}><Pojok /></Par><g transform={`translate(135 240) scale(${2.5 + e * 0.35 - up * 0.1}) translate(-135 ${-(318 - m * 26) + up * 134})`}><Pocong x={135} y={330} s={1} look={[0, 0]} talk={up * 0.9} head={up * 8} /></g>
    </Panggung>
  );
};
