import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Hutan, Lampu, PUCAT, Pocong } from "../tokoh";

export const S19: React.FC = () => {
  const { t, dur } = useShot(); const f = dur - 0.42; const on = t > f ? 1 : [0, 0, 1, 0, 0, 0, 1, 0][Math.floor(t * 9) % 8] * 0.5; const r = osc(t, 0.5, 20);
  return (
    <Panggung amb="#0f1530" bloom={0.5} shake={1.6} from={[135, 246, 1.04]} to={[135, 232, 1.2]} sinar={[{ x: 135, y: 186, r: 260, c: BOHLAM, i: on }, { x: 240, y: 300, r: 190, c: PUCAT, i: t > f ? 0 : 0.55 }]}>
      <Hutan /><Par>{t < f && <Pocong x={214} y={640} s={2.1} seed="z" head={-10} look={[-2, -1]} opacity={ramp(t, 0.4, 0.8)} />}<Lampu x={135} y={176} s={2.8} on={on} tali={70} /><g transform={`translate(128 226) rotate(${r * 0.5})`} filter="url(#cut)"><path d="M-20 44 L-26 340 H34 L26 44Z" fill="#9c4438" /><path d="M-22 48 Q-34 4 -18 -14 Q-12 -20 -8 -10 L-6 8 L18 6 L20 -12 Q26 -20 30 -8 Q36 20 26 48Z" fill="#ad7449" /><path d="M-6 8 Q6 14 18 6 M-14 24 Q4 34 24 22" stroke="#0004" strokeWidth="1.6" fill="none" /></g></Par>
    </Panggung>
  );
};
