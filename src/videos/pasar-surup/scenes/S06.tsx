import React from "react";
import { Easing } from "remotion";
import { Bayu, Damar, Fog, Ground, Hills, Par, Path, Perempuan, Pine, Sky, Stage, Tx, osc, ramp, useShot } from "../kit";

export const S06: React.FC = () => {
  const { t, q } = useShot(); const x = ramp(t, 0.9, 3.2, -60, 206, Easing.out(Easing.quad)); const see = t > 1.5;
  return (
    <Stage mood="fog" from={[120, 262, 1.05]} to={[146, 262, 1.16]}>
      <Par d={0.1}><Sky m="fog" /></Par><Hills m="fog" /><Fog y={320} o={0.5} />
      <Par d={0.85}><Ground m="fog" y={360} /><Path c="#7d6d57" /><Pine x={258} y={376} s={0.9} c="#4e5e4c" />
        <g filter="url(#cut)"><rect x={217} y={286} width={7} height={104} fill="#4a3626" /><path d="M186 276 L250 272 L262 287 L250 302 L186 300Z" fill="#74512f" /></g><Tx x={220} y={292} s={13} c="#efe6cf">POS 5</Tx></Par>
      <Par><Perempuan x={x} y={404 + osc(q, 2.2, 1.6)} s={0.96} eyes="half" look={[x > 110 ? -3 : 3, 0]} la={[3, 0]} ra={[-3, 0]} />
        <Bayu x={46} y={446} pack="#36435c" eyes={see ? "wide" : "open"} look={[see ? 3 : 1, 0]} brow={see ? "up" : "flat"} />
        <Damar x={122} y={450} pack="#8a5230" look={[ramp(t, 1.2, 2.4, -3, 3), 0]} brow="up" head={ramp(t, 1.2, 2.4, -5, 6)} /></Par>
      <Fog y={440} o={ramp(t, 0.6, 3, 0.1, 0.6)} />
    </Stage>
  );
};
