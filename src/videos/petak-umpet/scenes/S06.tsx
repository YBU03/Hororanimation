import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BULAN, RACUN, Laras } from "../tokoh";

export const S06: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Panggung amb="#161e38" bloom={0.34} shake={0.5} from={[135, 250, 1.08]} to={[135, 234, 1.42]} sinar={[{ x: 60, y: 200, r: 220, c: BULAN, i: 0.95 }, { x: 240, y: 300, r: 150, c: RACUN, i: 0.5 }]}>
      <Par d={0.7}><rect x={-250} y={-250} width={800} height={900} fill="#7a6248" /></Par><Par><Laras x={135} y={590} s={1.95} eyes="wide" noBlink brow="sad" mouth="open" talk={talk("Laras")} look={[0, 0]} head={osc(t, 0.25, 0.8)} />{t > 0.6 && <path d={`M156 ${252 + ramp(t, 0.6, 2.2) * 36} q-4 8 0 11 q5 -3 0 -11Z`} fill="#d8ecf6" />}<path filter="url(#cut)" d={`M-80 640 V${420 - t * 8} Q40 ${372 - t * 8} 135 ${392 - t * 8} Q230 ${372 - t * 8} 350 ${420 - t * 8} V640Z`} fill="#5a4a78" /></Par>
    </Panggung>
  );
};
