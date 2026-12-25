import React from "react";
import { Easing } from "remotion";
import { Bayu, Hills, Live, Par, Perempuan, Stage, osc, ramp, useShot } from "../kit";

export const S35: React.FC = () => {
  const { t, q, talk, line } = useShot(); const a = line(0).a + 1.2, b = line(1).a; const x = ramp(t, a, b - 0.15, 330, 206, Easing.out(Easing.quad));
  return (
    <Stage mood="fog" from={[135, 250, 1.12]} to={[146, 240, 1.34]} shake={t > b ? 0 : 1.6} tint={0.12}>
      <rect x={-100} y={-100} width={500} height={700} fill="#4d5a55" /><Par d={0.4}><Hills m="fog" y={330} /></Par><Par><Live q={Math.min(q, b)} t={Math.min(t, b)} n={61 + Math.floor(Math.min(t, b) * 3)} dusk={ramp(t, 0, b)}>
        <Perempuan x={x} y={420 + osc(q, 2.4, 1.6)} s={0.98} eyes={t > b ? "wide" : "half"} look={[t > b ? 0 : -3, 0]} mouth="smile" talk={talk("Perempuan")} head={t > b ? 8 : 0} />
        <Bayu x={98} y={556} s={1.72} pack="#36435c" noBlink={t > b} eyes={t > b - 0.3 ? "wide" : "open"} look={[t > b - 0.5 ? 4 : 0, 0]} brow={t > b - 0.3 ? "sad" : "flat"} mouth={t > b ? "open" : "smile"} head={t > b - 0.4 ? 10 : 0} /></Live></Par>
    </Stage>
  );
};
