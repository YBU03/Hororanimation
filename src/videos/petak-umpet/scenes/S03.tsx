import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BULAN, Laras } from "../tokoh";

export const S03: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Panggung amb="#1a2342" bloom={0.32} from={[135, 250, 1.06]} to={[135, 244, 1.18]} sinar={[{ x: 60, y: 200, r: 240, c: BULAN, i: 0.95 }]}>
      <Par d={0.7}><rect x={-250} y={-250} width={800} height={900} fill="#7a6248" />{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${-180 + i * 32} -250 V650`} stroke="#0002" strokeWidth="1.6" />)}</Par><Par><Laras x={135} y={590} s={1.92} eyes="wide" noBlink brow="sad" talk={talk("Laras")} look={[2.6, 0]} head={-4 + osc(t, 0.4, 0.5)} /><path filter="url(#cut)" d="M-80 640 V420 Q40 372 135 392 Q230 372 350 420 V640Z" fill="#5a4a78" /></Par>
    </Panggung>
  );
};
