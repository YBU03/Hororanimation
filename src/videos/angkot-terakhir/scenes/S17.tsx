import React from "react";
import { Ibu, Par, Tx, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Dimas, Kabin, MATI } from "../tokoh";

export const S17: React.FC = () => {
  const { t, talk } = useShot(); const k = ramp(t, 0.2, 1);
  return (
    <Panggung amb="#17242a" bloom={0.34} from={[135, 250, 1.04]} to={[135, 236, 1.24]} sinar={[{ x: 200, y: 190, r: 240, c: MATI, i: 0.95, fl: 0.05 }, { x: 20, y: 300, r: 180, c: "#ffe2a8", i: 0.55 }, { x: 100, y: 420, r: 110, c: "#ffe2a8", i: 0.75 }]}>
      <Par d={0.6}><Kabin laju={0} /></Par><Par><Dimas x={135} y={590} s={1.95} eyes="open" noBlink brow="sad" mouth="sad" talk={talk("Dimas")} look={[-0.6, 0.4]} head={5 - k * 2} />{t > 1 && <path d={`M157 ${254 + ramp(t, 1, 2.6) * 34} q-4 8 0 11 q5 -3 0 -11Z`} fill="#bfeadb" />}<g transform={`translate(${92} ${500 - k * 94}) rotate(-9)`}><path filter="url(#cut)" d="M-44 -26 L42 -28 L45 24 L-42 27Z" fill="#e6d8b2" /><Tx x={0} y={-8} s={9.5} w={800} c="#7a2a20">Ibu (rumah)</Tx><path d="M-32 4 q6 -6 10 0 t10 0 t10 0 t10 0 t10 0 M-30 15 q5 -5 9 0 t9 0 t9 0" stroke="#2a1a10" strokeWidth="1.8" fill="none" /><path filter="url(#cut)" d="M30 34 Q18 18 28 4 Q36 -4 42 6 L54 40 L70 130 H34Z" fill="#a3b0aa" /></g></Par>
    </Panggung>
  );
};
