import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Karso, Pojok } from "../../warung-alas-1/tokoh";
import { FAJAR } from "../tokoh";

export const S10: React.FC = () => {
  const { t, talk, line } = useShot(); const k = ramp(t, line(0).a + 1.9, line(0).b);
  return (
    <Panggung amb="#17141f" bloom={0.34} from={[135, 248, 1.04]} to={[135, 232, 1.3]} sinar={[{ x: 190, y: 320, r: 240, c: "#ff9a3c", i: 0.9 - k * 0.3, fl: 0.1 }, { x: 40, y: 130, r: 240, c: FAJAR, i: k * 0.9 }]}>
      <Par d={0.6}><Pojok /></Par><Par><Karso x={135} y={592} s={2.1} eyes={k > 0.6 ? "happy" : "half"} noBlink brow="sad" mouth="smile" look={[0, 0.5]} talk={talk("Mbah Karso")} head={-5 + k * 4} /></Par>
    </Panggung>
  );
};
