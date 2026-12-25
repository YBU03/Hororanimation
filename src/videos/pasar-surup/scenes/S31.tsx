import React from "react";
import { Damar, Door, Ibu, Par, Room, Stage, osc, ramp, useShot } from "../kit";

export const S31: React.FC = () => {
  const { t, q } = useShot(); const k = ramp(t, 0.2, 1.1);
  return (
    <Stage mood="homeNight" from={[135, 268, 1.12]} to={[135, 262, 1.34]} tint={0.28}>
      <Par><Room night /><Door open={1} /><circle cx={135} cy={300} r={170} fill="url(#glow)" opacity=".35" />
        <Damar x={164} y={386} s={1} wet eyes={t > 1.5 ? "open" : "half"} look={[0, 0]} mouth="flat" la={[ramp(t, 0.9, 1.6, 6, 26), 20]} ra={[-5, -5]} />
        <Ibu x={ramp(t, 0, 1.1, 44, 108)} y={392} s={0.98} eyes="closed" brow="sad" mouth="sad" lean={k * 5} head={k * 9} ra={[-k * 62, -k * 88]} la={[8 + osc(q, 1, 2), 10]} />
        <ellipse cx={150} cy={394} rx={30 + t * 9} ry={4 + t} fill="#7ea6bd" opacity=".45" /></Par>
    </Stage>
  );
};
