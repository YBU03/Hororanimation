import React from "react";
import { Ground, Hills, Par, Perempuan, Sky, Stage, Stall, Wall, osc, ramp, useShot } from "../kit";

export const S30: React.FC = () => {
  const { t, q, talk, line } = useShot(); const u = line(1).a; const off = (i: number) => 1 - ramp(t, u + 0.35 + i * 0.42, u + 0.5 + i * 0.42); const dk = ramp(t, u + 0.3, u + 2.2, 0, 0.62);
  return (
    <Stage mood="dusk" from={[135, 250, 1.02]} to={[135, 206, 1.34]}>
      <Par d={0.1}><Sky m="dusk" /></Par><Hills m="dusk" y={280} /><Par d={0.6}><Ground m="dusk" y={330} /><Stall x={18} y={350} s={0.8} on={off(0)} /><Stall x={252} y={350} s={0.8} on={off(1)} c={["#53304a", "#caa777"]} /><Stall x={82} y={330} s={0.55} on={off(2)} c={["#3f4a2f", "#c9a46a"]} /><Stall x={192} y={330} s={0.55} on={off(3)} /></Par>
      <rect width={270} height={480} fill="#0a0408" opacity={dk} />
      <Par><Perempuan x={135} y={506 + osc(q, 3, 1.5)} s={1.72} eyes={t > u ? "wide" : "half"} look={[t < u ? -3 : 0, 0]} talk={talk("Perempuan")} mouth={t > line(1).b ? "smile" : "flat"} head={t > u ? 6 : -3} la={[t < u ? ramp(t, 0.2, 0.7, 6, 88) : ramp(t, u, u + 0.4, 88, 6), -8]} ra={[-6, -4]} /><Wall x0={-50} x1={330} y={470} rows={3} seed="s" /></Par>
    </Stage>
  );
};
