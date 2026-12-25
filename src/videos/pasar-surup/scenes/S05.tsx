import React from "react";
import { Bayu, Damar, Grass, Ground, Hills, Par, Path, Pine, Sky, Stage, osc, useShot, walk } from "../kit";

export const S05: React.FC = () => {
  const { t, q } = useShot(); const a = walk(q, 1.1), b = walk(q + 0.3, 1.1);
  return (
    <Stage mood="day" from={[112, 262, 1.06]} to={[158, 256, 1.1]}>
      <Par d={0.1}><Sky m="day" /></Par><Hills m="day" /><Par d={0.8}><Ground m="day" y={362} /><Path /></Par>
      <Par d={0.9}><Pine x={16} y={392} s={1.1} /><Pine x={258} y={384} s={1} c="#36492f" /></Par>
      <Par><g transform={`translate(${t * 11} ${-t * 3})`}>
        <Bayu x={68} y={436 + b.bob} pack="#36435c" mouth="smile" brow="up" look={[2, 0]} head={4} ll={b.ll} rl={b.rl} la={b.la} ra={b.ra} />
        <Damar x={150} y={424 + a.bob} pack="#8a5230" mouth="smile" eyes={t > 1.6 ? "happy" : "open"} look={[-2, 0]} head={-6} ll={a.ll} rl={a.rl} la={a.la} ra={[-130 + osc(q, 0.6, 12), -30]} /></g></Par>
      <Par d={1.6}><Grass y={486} c="#2f4128" h={44} n={34} /></Par>
    </Stage>
  );
};
