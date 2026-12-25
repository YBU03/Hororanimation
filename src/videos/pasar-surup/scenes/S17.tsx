import React from "react";
import { Bayu, Fog, Ground, Hills, Par, Sky, Stage, Stone, Wall, osc, useShot } from "../kit";

export const S17: React.FC = () => {
  const { t } = useShot();
  return (
    <Stage mood="fog" from={[128, 270, 1.26]} to={[135, 262, 1.02]}>
      <Par d={0.1}><Sky m="fog" /></Par><Hills m="fog" y={290} /><Fog y={310} o={0.6} /><Par d={0.85}><Ground m="fog" y={350} /><Wall x0={-50} x1={56} y={372} rows={3} seed="k" /></Par>
      <Par><Wall x0={206} x1={340} y={424} rows={2} seed="h" />{[104, 136, 170, 122, 196].map((x, i) => <Stone key={i} seed={"d" + i} x={x} y={398 + (i % 3) * 16} />)}
        <g transform="translate(178 440) rotate(-14)" filter="url(#cut)"><rect x={-27} y={-52} width={54} height={56} rx={11} fill="#8a5230" /><rect x={-22} y={-64} width={44} height={14} rx={7} fill="#8a7d58" /><rect x={-16} y={-30} width={32} height={24} rx={4} fill="#6d3f24" /></g>
        <Bayu back x={62} y={470} s={1.06} pack="#36435c" head={osc(t, 2.2, 14)} la={[10, 14]} ra={[-10, -14]} /></Par>
      <Fog y={440} o={0.4} />
    </Stage>
  );
};
