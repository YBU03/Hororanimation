import React from "react";
import { Mbah, Par, Room, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { ALAS, BOHLAM } from "../../warung-alas-1/tokoh";
import { Bingkai, Dimas, Gagang } from "../tokoh";

export const S19: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Panggung amb="#30262a" bloom={0.36} from={[135, 250, 1.02]} to={[135, 236, 1.26]} sinar={[{ x: 70, y: 190, r: 250, c: BOHLAM, i: 0.95, fl: 0.06 }, { x: 260, y: 330, r: 150, c: ALAS, i: 0.4 }]}>
      <Par d={0.7}><Room night /><Bingkai id="d1" x={212} y={150} s={0.95} r={2}><Dimas hidup x={0} y={150} s={0.95} eyes="happy" mouth="smile" /></Bingkai></Par><Par><Mbah x={122} y={590} s={1.95} eyes="wide" noBlink brow="sad" mouth="open" talk={talk("Ibu Dimas")} look={[0, 0]} head={5 + osc(t, 0.3, 0.8)} /><Gagang x={184} y={262} r={96} s={1.35} /><path filter="url(#cut)" d="M176 490 L172 306 Q166 270 184 264 Q204 262 206 282 L204 318 L226 490Z" fill="#4f4036" /><path filter="url(#cut)" d="M172 312 Q166 272 180 264 L200 262 Q210 272 206 312Z" fill="#9c6a45" />{t > 0.9 && <path d={`M98 ${250 + ramp(t, 0.9, 2.8) * 36} q-4 8 0 11 q5 -3 0 -11Z`} fill="#d8ecf6" />}</Par>
    </Panggung>
  );
};
