import React from "react";
import { Ghost, Hills, Par, Sky, Stage, Stall, osc, ramp, useShot } from "../kit";

export const S25: React.FC = () => {
  const { t, q } = useShot(); const h = t > 1.12; const a = ramp(t, 1.0, 1.14, 0, 1);
  return (
    <Stage mood="dusk" from={[135, 256, 1]} to={[135, 226, h ? 1.34 : 1.05]} shake={h && t < 1.4 ? 4 : 0} ease={(n) => (n < 0.25 ? n * 0.2 : 0.05 + ((n - 0.25) / 0.75) * 0.95)}>
      <Par d={0.1}><Sky m="dusk" /></Par><Hills m="dusk" y={280} /><Par d={0.6}><Stall x={30} y={330} s={0.9} /><Stall x={240} y={330} s={0.9} c={["#3f4a2f", "#c9a46a"]} /></Par>
      <Par d={0.85}>{[[34, 470, 2, 1.1], [236, 474, 0, 1.1], [96, 440, 3, 0.9], [182, 442, 4, 0.9]].map(([x, y, v, s]) => <Ghost key={v} v={v} x={x} y={y} s={s} back={!h} head={h ? 0 : osc(q, 2, 7, v * 0.3)} lean={(1 - a) * (h ? 5 : 0)} />)}</Par>
      <Par d={1.15}><Ghost v={0} x={136} y={600} s={2} back={!h} head={h ? ramp(t, 1.8, 4, 0, 13) : osc(q, 2.3, 5)} /></Par>
    </Stage>
  );
};
