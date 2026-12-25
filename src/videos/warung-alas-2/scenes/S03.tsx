import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Gelas, PUCAT, Pojok } from "../../warung-alas-1/tokoh";
import { Meja } from "../tokoh";

export const S03: React.FC = () => {
  const { t, line } = useShot(); const a = line(0).a + 0.5; const k = ramp(t, a, a + 1.5, 0, 1, (n) => n); const j = t > a + 1.5;
  return (
    <Panggung amb="#1b1a30" bloom={0.34} from={[135, 246, 1.04]} to={[135, 296, 1.34]} sinar={[{ x: 60, y: 200, r: 240, c: BOHLAM, i: 0.95, fl: 0.06 }, { x: 150, y: 20, r: 220, c: PUCAT, i: 0.4 }]}>
      <Par d={0.7}><Pojok /></Par><Par><Meja y={352} /><Gelas x={135} y={350} s={2.4} uap={0.6} /><path d={j ? `M136 -40 Q${128 + osc(t, 2, 5)} 160 138 299 q10 5 -6 9 q-14 3 2 8` : `M${136 + osc(t, 0.9, 18)} ${-150 + k * 448} q${osc(t, 0.7, 26)} -50 ${osc(t, 0.9, 8)} -100 q${osc(t, 0.8, 20)} -40 0 -96`} stroke="#0b090d" strokeWidth="2.6" fill="none" strokeLinecap="round" />{j && <ellipse cx={135} cy={300} rx={8 + ((t - a) * 14) % 14} ry={2.4} fill="none" stroke="#8a5a34" strokeWidth="1.4" />}</Par>
    </Panggung>
  );
};
