import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bayangan, Gelas, PUCAT, Pojok } from "../tokoh";

export const S13: React.FC = () => {
  const { t, line } = useShot(); const u = 1 - ramp(t, 0.2, line(0).b);
  return (
    <Panggung amb="#171a30" bloom={0.34} from={[135, 262, 1]} to={[135, 278, 1.3]} sinar={[{ x: 60, y: 200, r: 210, c: BOHLAM, i: 0.5 + u * 0.45, fl: 0.05 }, { x: 160, y: 200, r: 190, c: PUCAT, i: 0.55 - u * 0.35 }]}>
      <Par d={0.7}><Pojok /></Par><Par><g filter="url(#blurS)"><Bayangan x={150} y={560} s={2.1} c="#100f17" /></g><g filter="url(#sh)"><path d="M-60 344 H330 V360 H-60Z" fill="#8f6239" /><path d="M-60 360 H330 V600 H-60Z" fill="#5a3a24" /></g><Gelas x={128} y={342} s={2.3} uap={u} />{t > 1.1 && <circle cx={150 + Math.cos(t * 5) * 26} cy={272 + Math.sin(t * 7) * 14} r={2} fill="#0a0808" />}</Par>
    </Panggung>
  );
};
