import React from "react";
import { Fog, Grass, Ground, Hills, Par, Pine, Sky, Stage, Sun, Tag, osc, useShot } from "../kit";

export const S04: React.FC = () => {
  const { t } = useShot();
  return (
    <Stage mood="day" from={[120, 270, 1.02]} to={[150, 235, 1.12]}>
      <Par d={0.1}><Sky m="day" /><Sun x={208} y={112} c="#fbf0c0" r={20} /></Par><Hills m="day" y={320} />
      <Fog y={330} o={0.45} /><Par d={1.1}><Ground m="day" y={420} /><Pine x={32} y={448} s={1.05} /><Pine x={236} y={452} s={1.25} c="#36492f" /><Pine x={82} y={432} s={0.6} c="#4c6343" /></Par>
      <Par d={1.5}><Grass y={478} c="#33452b" h={34} /></Par>
      {[0, 1, 2].map((i) => <path key={i} transform={`translate(${60 + t * 22 + i * 17} ${150 - t * 6 + i * 9})`} d={`M-7 ${osc(t, 0.5, 3, i * 0.3)} Q-3 -4 0 0 Q3 -4 7 ${osc(t, 0.5, 3, i * 0.3)}`} stroke="#2b3027" fill="none" strokeWidth="1.6" />)}
      <Tag w={208} y={104} at={0.25} s={13}>GUNUNG SANGKALA, 2019</Tag>
    </Stage>
  );
};
