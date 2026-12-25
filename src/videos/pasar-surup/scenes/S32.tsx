import React from "react";
import { Damar, Ibu, Par, Room, Stage, osc, ramp, useShot } from "../kit";

export const S32: React.FC = () => {
  const { t, talk, line } = useShot(); const a = line(1).a;
  return (
    <Stage mood="homeNight" from={[140, 252, 1]} to={[168, 220, 1.36]}>
      <Par d={0.6}><Room night /></Par>
      <Par><Damar x={176} y={600} s={2.2} wet noBlink eyes={t > a - 0.5 ? "wide" : "open"} look={[t > a - 0.5 ? 0 : -2, 0]} talk={talk("Damar")} mouth="flat" head={-3} /></Par>
      <Par d={1.2}><Ibu back x={46} y={640} s={2.3} head={8 + osc(t, 2.6, 1.5)} /></Par><rect width={270} height={480} fill="#050812" opacity={ramp(t, a - 0.5, a, 0, 0.22)} />
    </Stage>
  );
};
