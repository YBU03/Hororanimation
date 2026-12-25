import React from "react";
import { Easing } from "remotion";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Pojok } from "../../warung-alas-1/tokoh";
import { BARA } from "../../warung-alas-2/tokoh";
import { Genderuwo } from "../tokoh";

export const S04: React.FC = () => {
  const { t } = useShot(); const d = ramp(t, 0.15, 0.5, 0, 1, Easing.in(Easing.quad)); const b = d * (13 + osc(t, 0.5, 1.6) * Math.max(0, 1 - (t - 0.5) / 2));
  return (
    <Panggung amb="#2a1c1a" bloom={0.32} shake={t > 0.45 && t < 0.75 ? 8 : 0.6} from={[135, 262, 1.02]} to={[135, 282, 1.2]} sinar={[{ x: 70, y: 200, r: 270, c: BOHLAM, i: 0.95 }, { x: 260, y: 300, r: 170, c: BARA, i: 0.6, fl: 0.2 }, { x: 130, y: 350, r: 190, c: BOHLAM, i: 0.8 }]}>
      <Par><Pojok /><g filter="url(#sh)">{[46, 130, 214].map((x) => <g key={x}><path d={`M${x - 24} 300 L${x - 28 - d * 4} 402 M${x + 24} 300 L${x + 28 + d * 4} 402`} stroke="#3f2918" strokeWidth="9" /></g>)}<path d={`M4 290 Q135 ${290 + b * 2} 256 290 V303 Q135 ${303 + b * 2} 4 303Z`} fill="#8f6239" /></g>{d > 0.9 && [0, 1, 2, 3].map((i) => <path key={i} d={`M${90 + i * 28} ${304 + b} l${3 - i} 9 l4 -3 l${2 - i} 10`} stroke="#1f120a" strokeWidth="2" fill="none" opacity={ramp(t, 0.5 + i * 0.35, 0.7 + i * 0.35)} />)}
        <clipPath id="duduk"><path d={`M-250 -400 H500 V${150 + d * 100 + b} Q${300} ${195 + d * 104 + b} 215 ${192 + d * 100 + b} Q132 ${172 + d * 100 + b * 1.6} 50 ${192 + d * 100 + b} Q-30 ${195 + d * 104 + b} -250 ${150 + d * 100 + b}Z`} /></clipPath><g clipPath="url(#duduk)"><Genderuwo x={130} y={-30 + d * 60 + b} s={1.05} belakang c="#24130d" /></g></Par><Par d={1.05}><rect x={-200} y={404} width={700} height={300} fill="#6e5a44" /></Par>
    </Panggung>
  );
};
