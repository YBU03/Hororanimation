import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Arwah, Duduk, HPB, Kabin, MATI, Rani } from "../tokoh";

export const S04: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0.3, 1);
  return (
    <Panggung amb="#1b2a30" bloom={0.32} shake={1.2} from={[120, 262, 1.04]} to={[150, 262, 1.14]} sinar={[{ x: 135, y: 130, r: 260, c: MATI, i: 0.85, fl: 0.12 }, { x: 40, y: 340, r: 110, c: HPB, i: 0.5 }, { x: 190, y: 340, r: 110, c: HPB, i: 0.5 }]}>
      <Par><Kabin />{[-24, 38, 162, 226, 288].map((x, i) => <Duduk key={x} id={"s4" + i} x={x} y={410} hp={0.7}><Arwah v={i} x={0} y={0} head={[9, -8, 10, -7, 8][i] + osc(t, 0.8, 1.4, i * 0.2)} la={[-6, -40]} ra={[6, 40]} /></Duduk>)}<Duduk id="s4r" x={100} y={410} c="#34405e"><Rani x={0} y={0} eyes={k > 0.5 ? "wide" : "open"} noBlink brow="sad" look={[t < 1.6 ? -4 : 4, 0]} head={t < 1.6 ? -4 : 4} la={[-6, -40]} ra={[6, 40]} /></Duduk></Par>
    </Panggung>
  );
};
