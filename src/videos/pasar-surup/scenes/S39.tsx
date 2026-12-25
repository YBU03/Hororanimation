import React from "react";
import { Fog, Ground, Hills, Par, Path, Perempuan, Pine, Sky, Stage, osc, ramp, useShot } from "../kit";

export const S39: React.FC = () => {
  const { t, q, line } = useShot(); const a = line(1).a; const k = ramp(t, a - 0.7, a + 0.5);
  return (
    <Stage mood="fog" from={[140, 238 + k * 95, 1.04 + k * 0.62]} to={[142, 246 + k * 87, 1.16 + k * 0.62]}>
      <Par d={0.1}><Sky m="fog" /></Par><Hills m="fog" /><Fog y={320} o={0.6} /><Par d={0.9}><Ground m="fog" y={356} /><Path c="#7d6d57" /><Pine x={18} y={424} s={1.35} c="#46564a" /><Pine x={256} y={414} s={1.25} c="#46564a" /></Par>
      <Par><Perempuan back x={146} y={378 + osc(q, 2.6, 1.6)} s={0.66} head={ramp(t, a + 0.6, a + 1.6, 0, 11)} />
        {[[150, 402], [130, 416], [158, 438]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={11} ry={2.6} fill="#a9b7b8" opacity=".55" />)}</Par>
      <Fog y={400} o={ramp(t, 0, 4, 0.65, 0.15)} />
    </Stage>
  );
};
