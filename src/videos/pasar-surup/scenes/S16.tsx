import React from "react";
import { Bayu, Sky, Stage, ramp, useShot } from "../kit";

export const S16: React.FC = () => {
  const { t } = useShot(); const c = Math.max(ramp(t, 0.15, 0.32) - ramp(t, 0.42, 0.62), ramp(t, 0.95, 1.12)); const h = 80 + c * 162;
  return (
    <Stage mood="dusk" from={[135, 240, 1]} to={[135, 240, 1.06]}>
      <Sky m={t > 0.38 ? "fog" : "dusk"} /><Bayu x={135} y={805} s={3.3} eyes={c > 0.4 ? "closed" : "wide"} noBlink look={[0, 0]} shadow={false} />
      <path d={`M-20 -20 H290 V${h} Q135 ${h + 34} -20 ${h}Z`} fill="#0a0605" /><path d={`M-20 500 H290 V${480 - h} Q135 ${446 - h} -20 ${480 - h}Z`} fill="#0a0605" />
    </Stage>
  );
};
