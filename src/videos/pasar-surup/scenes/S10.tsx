import React from "react";
import { Bayu, Damar, Fog, Ground, Hills, Par, Sky, Stage, Wall, osc, ramp, useShot } from "../kit";

export const S10: React.FC = () => {
  const { t } = useShot();
  return (
    <Stage mood="fog" from={[135, 240, 1.24]} to={[135, 262, 1.04]}>
      <Par d={0.1}><Sky m="fog" /></Par><Hills m="fog" y={285} /><Fog y={300} o={0.7} />
      <Par d={0.8}><Ground m="fog" y={330} /><Wall x0={-60} x1={76} y={356} rows={4} w={24} h={14} seed="a" /><Wall x0={176} x1={330} y={360} rows={5} w={24} h={14} seed="b" /><Wall x0={98} x1={160} y={346} rows={2} w={20} h={12} seed="c" /></Par>
      <Par><Wall x0={-60} x1={54} y={412} rows={4} seed="d" /><Wall x0={226} x1={340} y={418} rows={5} seed="e" />
        <Damar back x={108} y={456} s={0.74} pack="#8a5230" head={osc(t, 5, 6)} /><Bayu back x={166} y={460} s={0.74} pack="#36435c" head={osc(t, 4, -5)} /></Par>
      <Fog y={410} o={ramp(t, 0, 5, 0.95, 0.35)} n={9} />
    </Stage>
  );
};
