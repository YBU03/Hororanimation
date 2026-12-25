import React from "react";
import { Easing } from "remotion";
import { Fog, Grass, Ground, Hills, Par, Sky, Stage, Sun, Wall, ramp, useShot } from "../kit";

export const S37: React.FC = () => {
  const { t } = useShot();
  return (
    <Stage mood="day" from={[135, 240, 1.02]} to={[150, 316, 1.6]} ease={Easing.in(Easing.quad)}>
      <Par d={0.1}><Sky m="day" /><Sun x={66} y={150} c="#fff2c4" r={24} /></Par><Hills m="day" y={270} /><Fog y={300} o={0.7} />
      <Par><Ground m="day" y={340} /><Wall x0={-60} x1={340} y={440} rows={9} hot={[7, 7]} seed="u" /><path d="M-60 436 H340 V700 H-60Z" fill="#526845" filter="url(#sh)" /><Grass y={446} c="#3b4e31" h={20} /></Par><Fog y={440} o={ramp(t, 0, 3, 0.7, 0.35)} />
    </Stage>
  );
};
