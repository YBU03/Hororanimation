import React from "react";
import { Hills, Par, Sky, osc, ramp, useShot } from "../../pasar-surup/kit";
import { API, Arga, Panggung, Pohon, Rim } from "../cahaya";

export const S12: React.FC = () => {
  const { t, talk, line } = useShot(); const a = line(1).a; const d = ramp(t, a - 0.5, a + 2, 0, 1, (n) => n);
  const A = <Arga x={134} y={606} s={2.3} lampu={0} pack="#3f5a45" noBlink={t > a} eyes={t > a - 0.3 ? "half" : "wide"} brow="sad" look={[3, 0.6]} mouth="sad" talk={talk("Arga")} head={3 + osc(t, 0.5, 0.5)} />;
  return (
    <Panggung amb="#10152f" bloom={0.3} from={[132, 246, 1]} to={[136, 228, 1.2]} sinar={[{ x: 276, y: 300, r: 270, c: API, i: 1, fl: 0.14 }]} rim={<Par><Rim id="r12" dx={2.6} o={0.6}>{A}</Rim></Par>}>
      <Par d={0.1}><Sky m="night" /></Par><Hills m="night" y={290} /><Par d={0.5}><Pohon x={36} w={24} c="#2a3150" seed="af" /></Par>
      <Par>{A}{[[108, 0], [161, 0.25]].map(([x, o]) => <path key={x} d={`M${x} ${218 + Math.max(0, d - o) * 62} q-5 9 0 12 q5 -3 0 -12Z`} fill="#dff0ff" opacity={d > o ? 0.95 : 0} />)}</Par>
    </Panggung>
  );
};
