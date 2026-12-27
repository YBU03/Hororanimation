import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LAMPU, Dito, Ruang, Tetes } from "../tokoh";

export const S27: React.FC = () => {
  const { t, talk } = useShot(); const k = ramp(t, 0.2, 2.6);
  return (
    <Panggung amb="#1a1412" bloom={0.36} from={[135, 246, 1.08]} to={[135, 226, 1.62]} sinar={[{ x: 135, y: 205, r: 220 - k * 70, c: LAMPU, i: 1 }, { x: 20, y: 320, r: 150, c: "#ff3a2a", i: k * 0.5 }]}>
      <Par d={0.6}><Ruang lemari={0.9} /></Par><Par><Dito x={135} y={590} s={1.95} eyes="open" noBlink brow="mad" mouth="flat" look={[0, 0]} talk={talk("Dito")} head={-4 + k * 4} /><Tetes x={109} y={258 + k * 30} s={1.4} /></Par>
    </Panggung>
  );
};
