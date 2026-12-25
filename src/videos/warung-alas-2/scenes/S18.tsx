import React from "react";
import { Easing } from "remotion";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Pojok } from "../../warung-alas-1/tokoh";
import { AYU, Handuk, Meja, Punggung, Teko } from "../tokoh";

export const S18: React.FC = () => {
  const { t, line } = useShot(); const a = line(0).a + 0.75; const k = ramp(t, a, a + 0.22, 0, 1, Easing.in(Easing.quad));
  return (
    <Panggung amb="#1d1b34" bloom={0.34} shake={t > a + 0.2 && t < a + 0.5 ? 5 : 1} from={[135, 262, 1.24]} to={[135, 250, 1.06]} sinar={[{ x: 60, y: 180, r: 250, c: BOHLAM, i: 0.8 + k * 0.2, fl: 0.06 }, { x: 150, y: 270, r: 170, c: AYU, i: 0.9 - k * 0.6 }]}>
      <Par d={0.6}><Pojok /></Par><Par><Meja y={352} /><Teko x={130} y={354} s={1.6}><Punggung x={0} y={-15} s={0.35} /></Teko><Handuk x={130 - (1 - k) * 230} y={360 - (1 - k) * 150} s={1.5} r={(1 - k) * -50} /></Par><Par d={1.1}>{[0, 1].map((i) => <g key={i} transform={`translate(${(i ? 206 : 56) - (1 - k) * 230} ${330 - (1 - k) * 150 + ramp(t, a + 0.5, a + 1.2) * 170}) scale(${i ? -1 : 1} 1)`} filter="url(#cut)"><path d="M-30 30 L-60 260 H0 L16 34Z" fill="#9c4438" /><path d="M-26 36 Q-34 0 -14 -14 Q10 -22 22 -6 Q30 8 16 36Z" fill="#ad7449" /></g>)}</Par>
    </Panggung>
  );
};
