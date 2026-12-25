import React from "react";
import { Bayu, Damar, Fog, Ground, Hills, Par, Path, Perempuan, Pine, Sky, Stage, osc, ramp, useShot, walk } from "../kit";

export const S08: React.FC = () => {
  const { t, q, talk } = useShot(); const a = walk(q, 2.3, 42); const k = ramp(t, 0, 4.4, 0, 1, (n) => n); const s = 0.98 - k * 0.52;
  return (
    <Stage mood="fog" from={[128, 262, 1.05]} to={[140, 262, 1.12]} shake={1.2}>
      <Par d={0.1}><Sky m="fog" /></Par><Hills m="fog" /><Par d={0.85}><Ground m="fog" y={356} /><Path c="#7d6d57" /><Pine x={250} y={392} s={1.05} c="#4e5e4c" /><Pine x={196} y={360} s={0.5} c="#5d6d5b" /></Par>
      <Par><Perempuan back x={166 + k * 12} y={358 + osc(q, 2, 1)} s={0.42 - k * 0.1} opacity={1 - k * 0.6} />
        <Damar x={150 - k * 14} y={436 - k * 56 + a.bob * 2} s={s} pack="#8a5230" mouth="smile" eyes="happy" lean={9} head={t < 1.6 ? -10 : 4} back={t > 1.7} ll={a.ll} rl={a.rl} la={[a.la[0] * 1.3, -70]} ra={[a.ra[0] * 1.3, -70]} /></Par>
      <Fog y={352} o={0.35 + k * 0.4} />
      <Par d={1.25}><Bayu x={48} y={520} s={1.3} pack="#36435c" eyes="wide" brow="up" look={[2.5, 0]} ra={[-ramp(t, 2.3, 2.7, 10, 128), -14]} talk={talk("Bayu")} mouth="open" head={5} /></Par>
    </Stage>
  );
};
