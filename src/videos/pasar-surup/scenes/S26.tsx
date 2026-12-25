import React from "react";
import { Easing } from "remotion";
import { Damar, Ground, Hills, Lamp, Mbah, Par, Sky, Stage, Stall, Stone, Sun, Wall, osc, ramp, useShot } from "../kit";

export const S26: React.FC = () => {
  const { t, q, talk, line } = useShot(); const c = (t % 2.1) / 2.1; const lift = c < 0.5 ? ramp(c, 0.05, 0.45) : ramp(c, 0.6, 0.95, 1, 0); const turn = t > line(1).b - 0.1;
  return (
    <Stage mood="dusk" from={[164, 262, 1.1]} to={[126, 256, 1.12]}>
      <Par d={0.1}><Sky m="dusk" /><Sun x={64} y={178} /></Par><Hills m="dusk" y={285} /><Par d={0.6}><Stall x={30} y={345} s={0.55} /><Stall x={92} y={338} s={0.45} c={["#53304a", "#caa777"]} /></Par><Par d={0.85}><Ground m="dusk" y={352} /></Par>
      <Par><Wall x0={190} x1={350} y={442} rows={6} seed="n" />
        <Damar x={150} y={446} s={1.02} wet eyes={turn ? "open" : "half"} look={turn ? [-3, 0] : [2.6, 2]} brow="sad" head={turn ? -9 : 7} lean={turn ? 0 : 4 + lift * 3} ra={[-(28 + lift * 62), -(20 + lift * 12)]} la={[10, 10]} hold={!turn && c < 0.7 ? <g transform="translate(0 10)"><Stone x={0} y={6} seed="hold" w={30} h={20} /></g> : null} />
        </Par>
      <Par d={1.25}><Mbah x={ramp(t, 1.6, 3, -50, 32, Easing.out(Easing.quad))} y={500} s={1.24} look={[3, 0]} eyes="half" brow="sad" head={5} talk={talk("Mbah Ratmi")} ra={[-20, -20]} la={[8, 8]} /><Lamp x={ramp(t, 1.6, 3, 20, 102, Easing.out(Easing.quad))} y={434 + osc(q, 1.6, 2)} /></Par>
    </Stage>
  );
};
