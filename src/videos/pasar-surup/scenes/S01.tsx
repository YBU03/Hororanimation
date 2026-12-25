import React from "react";
import { Damar, Door, Par, Room, Stage, osc, ramp, useShot } from "../kit";

export const S01: React.FC = () => {
  const { t, q } = useShot(); const o = ramp(t, 0.1, 1.5);
  return (
    <Stage mood="homeNight" from={[135, 262, 1.02]} to={[135, 268, 1.34]}>
      <Par><Room night /><Door open={o} />
        <g opacity={ramp(t, 0.5, 1.3)}><Damar x={132} y={378} s={0.98} wet eyes="wide" noBlink lean={osc(q, 3, 0.6)} la={[4, 4]} ra={[-4, -4]} /></g>
        <ellipse cx={134} cy={386} rx={20 + t * 12} ry={3 + t * 1.6} fill="#7ea6bd" opacity=".45" />
      </Par>
      <rect width={270} height={480} fill="#dfeaff" opacity={t > 0.15 && t < 0.24 ? 0.35 : t > 0.32 && t < 0.38 ? 0.2 : 0} />
    </Stage>
  );
};
