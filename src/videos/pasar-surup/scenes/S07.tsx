import React from "react";
import { Fog, Hills, Par, Perempuan, Sky, Stage, ramp, useShot } from "../kit";

export const S07: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Stage mood="fog" from={[135, 236, 1]} to={[135, 226, 1.14]}>
      <Par d={0.1}><Sky m="fog" /></Par><Hills m="fog" y={270} /><Fog y={260} o={0.6} />
      <Par><Perempuan x={135} y={612} s={2.35} eyes="half" look={[ramp(t, 0.3, 0.6, -3.4, 3), 0]} head={ramp(t, 1.7, 2.8, 0, 9)} talk={talk("Perempuan")} mouth={t > 1.6 ? "smile" : "flat"} /></Par>
      <Fog y={455} o={0.75} />
    </Stage>
  );
};
