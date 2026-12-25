import React from "react";
import { Ghost, Ground, Hills, Lamp, Par, Puppet, Sky, Stage, Stall, Stone, osc, ramp, useShot } from "../kit";

export const S40: React.FC = () => {
  const { t, q, dur } = useShot(); const off = 1 - ramp(t, dur - 0.78, dur - 0.66); const h = ramp(t, 0.35, 0.6);
  return (
    <Stage mood="dusk" from={[135, 262, 1.02]} to={[135, 214, 1.3]}>
      <Par d={0.1}><Sky m="dusk" /></Par><Hills m="dusk" y={280} /><Par d={0.7}><Ground m="dusk" y={330} /><Stall x={36} y={362} s={0.95} on={off} /><Stall x={236} y={362} s={0.95} on={off} c={["#53304a", "#caa777"]} /><Ghost v={1} x={30} y={426} s={0.9} head={osc(q, 3, 5)} /><Ghost v={2} x={244} y={428} s={0.9} head={osc(q, 3.4, 5)} /></Par>
      <Par><circle cx={210} cy={236} r={120} fill="url(#glow)" opacity={0.7 * off} /><Puppet x={135} y={520} s={1.72} top="#5a6a8c" bottom="#54463a" hat="beanie" faceless skin="#bba386" seed="bayuG" head={t < 0.35 ? -16 : -16 + h * 22} la={[8, 6]} ra={[-ramp(t, 0.4, 1, 8, 30), ramp(t, 0.4, 1, 0, 160)]} hold={<Stone x={2} y={14} w={26} h={18} seed="jual" />} />
        <g filter="url(#cut)"><rect x={-60} y={428} width={400} height={14} fill="#7a5032" /><rect x={-60} y={442} width={400} height={200} fill="#46291a" /></g>{[34, 74, 196, 238].map((x, i) => <Stone key={x} x={x} y={418} w={36} h={24} seed={"dag" + i} />)}<Lamp x={216} y={250} on={off} s={1.1} /></Par>
      <rect width={270} height={480} fill="#050203" opacity={(1 - off) * 0.93} />
    </Stage>
  );
};
