import React from "react";
import { Hills, Par, Sky, osc, ramp, useShot } from "../../pasar-surup/kit";
import { API, BULAN, Bapak, Panggung, Pohon, Rim } from "../cahaya";

export const S06: React.FC = () => {
  const { t, talk } = useShot();
  const B = <Bapak x={118} y={572} s={2.02} eyes="half" look={[0.6, 1]} brow="flat" talk={talk("Bapak")} head={osc(t, 3, 2)} ra={[-ramp(t, 0.2, 0.7, 6, 28), -ramp(t, 0.2, 0.7, 4, 140)]} hold={<path d="M-4 9 Q-5 25 -1 26 Q3 25 2 10Z" fill="#a87146" stroke="#0003" />} />;
  return (
    <Panggung amb="#141733" bloom={0.3} from={[135, 246, 1]} to={[133, 232, 1.16]} sinar={[{ x: 60, y: 470, r: 330, c: API, i: 1, fl: 0.2 }, { x: 118, y: 260, r: 130, c: "#ffc27a", i: 0.55, fl: 0.2 }]} rim={<Par><Rim id="r6" c={BULAN} dx={-2.4} o={0.5}>{B}</Rim></Par>}>
      <Par d={0.1}><Sky m="night" /></Par><Hills m="night" y={290} /><Par d={0.5}><Pohon x={226} w={26} c="#241a1c" seed="m" /></Par><Par>{B}</Par>
    </Panggung>
  );
};
