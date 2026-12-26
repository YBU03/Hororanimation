import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { BULAN, Banyu, Kebun } from "../tokoh";

export const S23: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Panggung amb="#1a2446" bloom={0.38} from={[135, 250, 1.04]} to={[135, 240, 1.2]} sinar={[{ x: 135, y: 220, r: 220, c: BULAN, i: 1 }, { x: 135, y: 420, r: 130, c: BOHLAM, i: 0.35 }]}>
      <Par d={0.8}><Kebun /></Par><Par><Banyu kotor x={135} y={580} s={1.86} eyes="open" noBlink brow="sad" mouth="sad" talk={talk("Banyu")} look={[0, 0.4]} head={6 + osc(t, 2, 1)} />{t > 0.8 && <path d={`M157 ${250 + ramp(t, 0.8, 2.6) * 36} q-4 8 0 11 q5 -3 0 -11Z`} fill="#d8ecf6" />}</Par><g fill="#4a301e" filter="url(#sh)"><path d="M-20 -20 H290 V500 H-20Z M22 70 V404 H248 V70Z" fillRule="evenodd" /><rect x={129} y={60} width={12} height={62} /></g><path d="M22 70 L110 70 L22 240Z" fill="#fff" opacity=".06" />
    </Panggung>
  );
};
