import React from "react";
import { Damar, Hills, Par, Sky, Stage, Sun, ramp, useShot } from "../kit";

export const S28: React.FC = () => {
  const { t, talk } = useShot(); const k = ramp(t, 0.2, 1.8);
  return (
    <Stage mood="dusk" from={[135, 256, 1]} to={[146, 218, 1.14]}>
      <Par d={0.1}><Sky m="dusk" /></Par><Par d={0.4}><Sun x={210} y={134} r={33} /></Par><Hills m="dusk" y={340} />
      <Par><Damar x={112} y={610} s={2.25} wet noBlink={t > 1.5} eyes={t > 1.4 ? "wide" : "open"} look={[k * 4, -k * 3.4]} brow="up" head={k * 11} mouth="open" talk={talk("Damar")} /></Par>
    </Stage>
  );
};
