import React from "react";
import { Easing } from "remotion";
import { ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { AturanUtuh } from "../tokoh";

export const S07: React.FC = () => {
  const { t, line } = useShot(); const a = line(0).a, b = line(1).a; const k = ramp(t, a - 0.1, a + 0.75, 0, 1, Easing.in(Easing.quad)); const z = ramp(t, a + 0.7, b + 0.5);
  return (
    <Panggung amb="#38281f" bloom={0.32} shake={t > a + 0.72 && t < a + 0.95 ? 7 : 0} from={[135, 240, 1]} to={[135, 240, 1.03]} sinar={[{ x: 135, y: 240, r: 250 - z * 50, c: BOHLAM, i: 1, fl: 0.1 }, { x: 135, y: 260, r: 150, c: "#ff5a2a", i: ramp(t, b + 1.6, b + 2.6) * 0.5 }]}>
      <g transform={`translate(135 240) scale(${1.02 + z * 0.24}) translate(-135 ${-240 - z * 74})`}><rect x={-200} y={-200} width={680} height={1000} fill="#5a3a24" />{[20, 78, 136, 194, 252].map((x) => <path key={x} d={`M${x} -200 V800`} stroke="#0005" strokeWidth="3" />)}<AturanUtuh x={135} y={206} s={1.02} r={-1.5} k={k} tanda={ramp(t, b + 0.1, b + 2.4, 0, 1, (n) => n)} /></g>
    </Panggung>
  );
};
