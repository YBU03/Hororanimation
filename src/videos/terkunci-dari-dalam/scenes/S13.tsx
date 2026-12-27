import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LAMPU, Yoga, Ruang } from "../tokoh";

export const S13: React.FC = () => {
  const { t, talk } = useShot(); const k = ramp(t, 0.35, 0.8);
  return (
    <Panggung amb="#241d17" bloom={0.36} from={[135, 250, 1.02]} to={[135, 226, 1.6]} sinar={[{ x: 135, y: 200, r: 210, c: LAMPU, i: 1 }, { x: 250, y: 330, r: 140, c: "#7a9ad8", i: 0.4 }]}>
      <Par d={0.6}><Ruang lemari={0.12} /></Par><Par><Yoga x={135} y={590} s={1.95} eyes={k > 0.4 ? "open" : "half"} noBlink look={[0, 3 - k * 3]} brow="flat" mouth="flat" talk={talk("Yoga")} head={8 - k * 8} /></Par>
    </Panggung>
  );
};
