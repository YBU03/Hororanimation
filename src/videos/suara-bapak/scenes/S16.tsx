import React from "react";
import { Easing } from "remotion";
import { Par, Sky, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung, Peniru, Pohon } from "../cahaya";

export const S16: React.FC = () => {
  const { t, talk } = useShot(); const k = ramp(t, 0.05, 0.55, 0, 1, Easing.out(Easing.quad)); const z = 1 + k * 2 + ramp(t, 1.5, 2.9) * 0.6; const gl = t > 1.55 && t < 1.68 ? 0 : 1;
  return (
    <Panggung amb="#0a0305" bloom={0.4} shake={2 + k * 4} from={[135, 240, 1]} to={[135, 228, 1.1]} sinar={[{ x: 135, y: 470, r: 360, c: "#ff5a22", i: gl, fl: 0.4 }, { x: 135, y: 250, r: 120, c: "#ff9a4a", i: 0.6 * gl, fl: 0.4 }]}>
      <Par d={0.1}><Sky m="night" /></Par><Par d={0.5}><Pohon x={24} w={24} c="#4a2a26" seed="ak" /><Pohon x={246} w={26} c="#4a2a26" seed="al" /></Par><Par><Peniru x={135} y={240 + 172 * z} s={z} senyum={0.35 + k * 0.65} talk={talk("Peniru")} head={-9 + k * 14 + osc(t, 0.16, 1.4)} la={[70 * k, 60]} ra={[-70 * k, -60]} /></Par>
    </Panggung>
  );
};
