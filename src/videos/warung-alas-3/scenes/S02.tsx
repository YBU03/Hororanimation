import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { BARA } from "../../warung-alas-2/tokoh";
import { Genderuwo } from "../tokoh";

export const S02: React.FC = () => {
  const { t, dur } = useShot(); const k = ramp(t, 0.2, dur - 0.4);
  return (
    <Panggung amb="#241614" bloom={0.32} from={[135, 236, 1.04]} to={[135, 226, 1.2]} sinar={[{ x: 40, y: 150, r: 230, c: BOHLAM, i: 0.8, fl: 0.14 }, { x: 200, y: 260, r: 230, c: BARA, i: 0.8, fl: 0.2 }]}>
      <Par d={0.8}><rect x={-200} y={-200} width={680} height={900} fill="#7a3420" /></Par><Par><Genderuwo x={135} y={570 - k * 22} s={1.8} r={-9 + k * 9} gelap={0.75 - k * 0.6} look={[0, 1.5]} /></Par><Par d={1.2}><path d="M-300 -300 H600 V74 H-300Z" fill="#2f1c10" /><path d="M-300 66 H600 V80 H-300Z" fill="#4a301e" /></Par>
    </Panggung>
  );
};
