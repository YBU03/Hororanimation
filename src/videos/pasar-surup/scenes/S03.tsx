import React from "react";
import { Damar, Par, Room, Stage, osc, ramp, useShot } from "../kit";

export const S03: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Stage mood="homeNight" from={[135, 250, 1]} to={[135, 262, 1.16]}>
      <Par d={0.6}><Room night /></Par>
      <Par><Damar x={135} y={640} s={2.5} wet noBlink={t > 1} eyes={t > 0.5 ? "wide" : "half"} brow="sad" look={[osc(t, 2.4, 1.6), 0]} head={-3 + ramp(t, 0.4, 2.4, 0, 6)} talk={talk("Damar")} mouth="sad" /></Par>
    </Stage>
  );
};
