import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, PUCAT, Pojok } from "../tokoh";

export const S14: React.FC = () => {
  const { t, talk, line } = useShot(); const a = line(1).a; const k = ramp(t, a - 0.6, a);
  const B = <Bagas x={96} y={578} s={1.95} eyes="open" brow="up" look={[3.8, 0]} mouth="flat" talk={talk("Bagas")} head={4 + k * 5} lean={k * 6} ra={[-20 - k * 40, -40]} />;
  return (
    <Panggung amb="#181a30" bloom={0.32} from={[128, 252, 1.02]} to={[146, 244, 1.16]} sinar={[{ x: 20, y: 150, r: 270, c: BOHLAM, i: 0.95, fl: 0.08 }, { x: 262, y: 280, r: 150, c: PUCAT, i: 0.45 }]}>
      <Par d={0.7}><Pojok /></Par><Par>{B}</Par><Par d={1.4}><g filter="url(#blurS)"><path d="M224 600 Q206 330 230 250 Q222 170 262 150 Q330 160 330 260 V600Z" fill="#1c1b24" /></g></Par>
    </Panggung>
  );
};
