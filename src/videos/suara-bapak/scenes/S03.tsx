import React from "react";
import { Grass, Hills, Par, Sky, Sun, useShot, walk } from "../../pasar-surup/kit";
import { Arga, Panggung, Pohon, SENJA } from "../cahaya";

export const S03: React.FC = () => {
  const { t, q } = useShot(); const w = walk(q, 0.9, 20); const sy = 214 + t * 9;
  return (
    <Panggung amb="#3a2436" bloom={0.42} from={[135, 262, 1.16]} to={[135, 246, 1.02]} sinar={[{ x: 96, y: sy, r: 330, c: SENJA, i: 1 }, { x: 96, y: sy, r: 120, c: "#ffd28a", i: 1 }]}>
      <Par d={0.1}><Sky m="dusk" /></Par><Par d={0.2}><Sun x={96} y={sy} r={50} c="#ffb04a" /></Par><Hills m="dusk" y={318} />
      <Par><path d="M-60 372 Q40 330 130 352 T330 396 V700 H-60Z" fill="#160a0c" filter="url(#sh)" /><Arga x={150 + t * 9} y={357 + t * 1.6 + w.bob * 0.3} s={0.3} top="#160a0c" bottom="#160a0c" skin="#160a0c" hairC="#160a0c" pack="#160a0c" faceless shadow={false} ll={w.ll} rl={w.rl} /></Par>
      <Par d={1.5}><Pohon x={-4} w={40} c="#0a0507" seed="k" /><Pohon x={276} w={46} c="#0a0507" seed="l" lean={-3} /><Grass y={486} c="#0a0507" h={50} n={36} /></Par>
    </Panggung>
  );
};
