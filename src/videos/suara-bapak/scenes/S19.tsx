import React from "react";
import { Fog, Ground, Hills, Par, Sky, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Arga, Panggung, Pohon } from "../cahaya";

export const S19: React.FC = () => {
  const { t, q } = useShot(); const c = ramp(t, 1.1, 1.5); const lx = 135 + Math.cos(t * 2.1 + 2.6) * 150;
  return (
    <Panggung amb="#0c1026" bloom={0.36} from={[135, 268, 1.02]} to={[135, 292, 1.26]} sinar={[{ x: lx, y: 350, r: 180, c: "#ff6a2a", i: 0.85, fl: 0.3 }, { x: 135, y: 250, r: 130, c: "#c6d8ff", i: 0.35 + c * 0.35 }]} depan={<><Par d={1.5}><g transform={`translate(${lx * 1.1 - 10} 0)`} opacity=".96" filter="url(#blurS)"><path d="M-30 520 Q-46 360 -24 300 Q-34 236 0 226 Q34 236 24 300 Q46 360 30 520Z" fill="#020205" /></g></Par><Fog alas y={452} o={0.35} c="#7f8fbc" /></>}>
      <Par d={0.1}><Sky m="night" /></Par><Hills m="night" y={296} /><Par d={0.6}><Pohon x={52} w={20} c="#3a3c58" seed="am" /><Pohon x={222} w={24} c="#3a3c58" seed="an" /></Par><Par d={0.9}><Ground m="night" y={372} /></Par>
      <Par><Arga x={135} y={ramp(t, 0.1, 0.6, 440, 470)} s={1.06} lampu={0} pack="#3f5a45" eyes={c > 0.5 ? "closed" : "wide"} noBlink brow="sad" look={[osc(q, 0.8, 3), 0]} head={c * 6} ll={[ramp(t, 0.1, 0.6, 0, 74), ramp(t, 0.1, 0.6, 0, -128)]} rl={[-ramp(t, 0.1, 0.6, 0, 74), ramp(t, 0.1, 0.6, 0, 128)]} la={[18, -44]} ra={[-18, 44]} /></Par>
    </Panggung>
  );
};
