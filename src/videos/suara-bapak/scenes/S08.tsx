import React from "react";
import { Fog, Ground, Hills, Par, Sky, osc, useShot, walk } from "../../pasar-surup/kit";
import { Arga, BULAN, Panggung, Pohon, Rim } from "../cahaya";

export const S08: React.FC = () => {
  const { t, q } = useShot(); const w = walk(q, 0.8, 18);
  const A = <Arga x={92 + t * 13} y={424 + w.bob} s={0.74} lampu={0} pack="#3f5a45" eyes="wide" brow="sad" look={[3, 0]} lean={4} ll={w.ll} rl={w.rl} la={[28, 24]} ra={[-78 + osc(q, 1, 6), -12]} />;
  return (
    <Panggung amb="#18203f" bloom={0.3} from={[112, 262, 1.04]} to={[158, 256, 1.14]} sinar={[{ x: 176, y: 92, r: 250, c: BULAN, i: 0.95 }, { x: 150, y: 350, r: 170, c: "#6f8ad0", i: 0.6, sy: 0.6 }]} rim={<Par><Rim id="r8" dx={-1.4} dy={1.4} o={0.6}>{A}</Rim></Par>}
      depan={<><Fog alas y={420 - t * 14} o={0.42} c="#8fa3cc" n={9} /><Par d={1.8}><Pohon x={6} w={44} c="#05060c" seed="q" /><Pohon x={280} w={54} c="#05060c" seed="r" lean={-3} /></Par></>}>
      <Par d={0.1}><Sky m="night" /><circle cx={176} cy={92} r={23} fill="#eef2ff" /></Par><Hills m="night" y={290} /><Fog y={310} o={0.6} c="#9db0da" n={8} /><Par d={0.7}><Pohon x={70} w={16} c="#2b3454" seed="s" /><Pohon x={128} w={12} c="#36416a" seed="t" /><Pohon x={206} w={18} c="#2b3454" seed="u" lean={2} /></Par><Par d={0.9}><Ground m="night" y={372} /></Par><Par>{A}</Par>
    </Panggung>
  );
};
