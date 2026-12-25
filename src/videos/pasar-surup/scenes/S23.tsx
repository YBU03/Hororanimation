import React from "react";
import { Grass, Ground, Hills, Lamp, Mbah, Par, Path, Pine, Sky, Stage, Sun, Tag, osc, useShot, walk } from "../kit";

export const S23: React.FC = () => {
  const { t, q } = useShot(); const w = walk(q, 0.7, 10);
  return (
    <Stage mood="dusk" from={[120, 270, 1.05]} to={[146, 248, 1.18]}>
      <Par d={0.1}><Sky m="dusk" /><Sun x={196} y={196} r={30} /></Par><Hills m="dusk" /><Par d={0.85}><Ground m="dusk" y={360} /><Path c="#8a4a26" /><Pine x={24} y={408} s={1.15} c="#33180f" /><Pine x={252} y={398} s={1.05} c="#33180f" /></Par>
      <Par><g transform={`translate(${t * 6 - 10} ${-t * 5 + 6})`}><Mbah x={126} y={442 + w.bob} s={1.04} eyes="half" look={[1, 0]} la={[24, -30]} ra={[-58 + osc(q, 1.6, 4), -28]} lean={3} head={-2} /><path d="M94 356 Q90 400 86 446" stroke="#3a2314" strokeWidth="5" fill="none" strokeLinecap="round" /><g transform={`rotate(${osc(q, 1.6, 9)} 216 330)`}><Lamp x={216} y={352} /></g></g></Par>
      <Par d={1.5}><Grass y={490} c="#210e09" h={54} n={34} /></Par><Tag w={86} y={104} at={0.18} s={17}>2024</Tag>
    </Stage>
  );
};
