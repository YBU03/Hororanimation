import React from "react";
import { random } from "remotion";
import { Grass, Hills, Par, Pine, Sar, Sky, Stage, osc, useShot, walk } from "../kit";

export const S18: React.FC = () => {
  const { q } = useShot();
  return (
    <Stage mood="night" tint={0.12} from={[118, 262, 1.05]} to={[152, 256, 1.12]}>
      <Par d={0.1}><Sky m="night" />{Array.from({ length: 34 }, (_, i) => <circle key={i} cx={random("s" + i) * 290 - 10} cy={random("t" + i) * 190} r={0.5 + random("u" + i) * 0.9} fill="#dfe6ff" opacity={0.35 + 0.4 * random("v" + i)} />)}</Par><Hills m="night" />
      <Par d={0.9}><Pine x={92} y={400} s={0.8} c="#16203a" /><Pine x={186} y={396} s={0.9} c="#16203a" /></Par>
      <Par>{[[52, 446, 0.66], [138, 468, 0.76], [222, 442, 0.64]].map(([x, y, s], i) => { const w = walk(q + i * 0.3, 0.9, 16); return <Sar key={i} x={x + q * 5} y={y + w.bob} s={s} ll={w.ll} rl={w.rl} la={w.la} ra={[-80 + osc(q, 3.4, 14, i * 0.33), -10]} look={[2, 1]} head={osc(q, 3.4, 8, i * 0.33)} seed={"sar" + i} hold={<rect x={-3} y={6} width={7} height={18} rx={2} fill="#ddd" />} />; })}</Par>
      <Par>{[[52, 446, 0.66], [138, 468, 0.76], [222, 442, 0.64]].map(([x, y, s], i) => <g key={i} style={{ mixBlendMode: "screen" }} transform={`translate(${x + q * 5 + 82 * s} ${y - 112 * s}) rotate(${-12 + osc(q, 3.4, -14, i * 0.33)})`}><path d="M0 -3 L190 -44 V48 L0 4Z" fill="url(#beam)" /></g>)}</Par>
      <Par d={1.5}><Grass y={488} c="#0a1020" h={52} n={34} /></Par>
    </Stage>
  );
};
