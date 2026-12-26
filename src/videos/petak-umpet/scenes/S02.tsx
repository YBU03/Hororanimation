import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BULAN, Laras, Peniru, Kamar } from "../tokoh";

export const S02: React.FC = () => {
  const { t } = useShot();
  return (
    <Panggung amb="#121a34" bloom={0.36} from={[135, 262, 1.02]} to={[146, 252, 1.2]} sinar={[{ x: 176, y: 250, r: 160, c: BULAN, i: 0.9 }, { x: 60, y: 160, r: 130, c: BULAN, i: 0.7 }, { x: 60, y: 430, r: 150, c: BULAN, i: 0.5 }]}>
      <Par><Kamar /><Peniru back diri id="a2" x={186} y={384} s={0.78} head={osc(t, 1.05, 5)} la={[2, 2]} ra={[-2, -2]} /></Par><Par d={1.25}><Laras back x={62} y={650} s={1.45} head={3} /><path filter="url(#cut)" d="M-80 640 V470 Q-20 426 62 440 Q150 430 200 480 V640Z" fill="#5a4a78" /><path d="M-60 500 Q60 456 190 506 M-60 540 Q60 500 196 548" stroke="#0003" strokeWidth="4" fill="none" /></Par>
    </Panggung>
  );
};
