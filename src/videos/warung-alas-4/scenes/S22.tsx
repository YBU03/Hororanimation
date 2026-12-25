import React from "react";
import { Easing } from "remotion";
import { osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Aturan, BOHLAM } from "../../warung-alas-1/tokoh";
import { Sobekan } from "../tokoh";

export const S22: React.FC = () => {
  const { t, dur } = useShot(); const h = 1.15; const k = ramp(t, h, h + 0.9, 0, 1, Easing.in(Easing.quad)); const z = ramp(t, 0.1, dur, 0, 1, (n) => n); const off = t > dur - 0.42;
  return (
    <Panggung amb="#30241f" bloom={0.32} redup={off ? 1 : 0} shake={t > h && t < h + 0.25 ? 7 : 0} from={[135, 240, 1]} to={[135, 240, 1.04]} sinar={[{ x: 135, y: 220, r: 240, c: BOHLAM, i: t > dur - 1 && Math.floor(t * 14) % 3 === 0 ? 0.3 : 1, fl: 0.1 }]}>
      <g transform={`translate(135 240) scale(${1 + z * 0.32}) translate(-135 ${-240 - z * 66})`}><rect x={-200} y={-200} width={680} height={1000} fill="#5a3a24" />{[20, 78, 136, 194, 252].map((x) => <path key={x} d={`M${x} -200 V800`} stroke="#0005" strokeWidth="3" />)}<Aturan x={135} y={214} s={1.02} r={-1.5} />
        <g transform={`translate(${135 + osc(t, 0.7, 14) * k + k * 20} ${214 + k * 330}) rotate(${-1.5 + k * 70}) scale(1.02)`}><Sobekan /></g>
        {t < h + 0.7 && <g transform={`translate(${250 - ramp(t, 0.35, 0.9) * 40 + k * 90} ${470 - ramp(t, 0.35, 0.9) * 128 + k * 190}) rotate(-26)`} filter="url(#cut)"><path d="M-20 30 L-26 320 H34 L26 30Z" fill="#7f4a3c" /><path d="M-20 34 Q-28 2 -14 -14 L-10 -30 Q-4 -36 -1 -28 L2 -34 Q8 -38 11 -28 L13 -22 Q20 -22 20 -10 Q28 14 20 34Z" fill="#a06c46" /></g>}</g>
    </Panggung>
  );
};
