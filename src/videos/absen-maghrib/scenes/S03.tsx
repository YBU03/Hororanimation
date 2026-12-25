import React from "react";
import { Ibu, Par, Room, osc, useShot, walk } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Dimas, LAMPU, SENJA } from "../tokoh";

export const S03: React.FC = () => {
  const { t, q } = useShot(); const w = walk(q, 1.3, 20);
  return (
    <Panggung amb="#54424a" bloom={0.32} from={[135, 262, 1.04]} to={[130, 262, 1.14]} sinar={[{ x: 175, y: 230, r: 210, c: LAMPU, i: 1, fl: 0.05 }, { x: 0, y: 220, r: 200, c: SENJA, i: 0.8 }]}>
      <Par><Room /><g filter="url(#sh)"><rect x={66} y={112} width={138} height={262} fill="#4a301e" /></g><rect x={77} y={122} width={116} height={252} fill="#e8763a" /><circle cx={112} cy={236} r={19} fill="#ffd27a" /><path d="M77 296 L104 262 L128 290 L160 250 L193 300 V374 H77Z" fill="#6b2f22" /><path d="M77 334 Q130 316 193 336 V374 H77Z" fill="#3d1c13" /><path filter="url(#sh)" d="M193 122 L214 112 V388 L193 374Z" fill="#6b452a" /><Ibu x={206} y={428} s={1.05} eyes="happy" mouth="smile" look={[-3, 1]} head={-5} la={[60, 40 + osc(q, 0.7, 22)]} /><Dimas x={104 - t * 13} y={432 + w.bob} s={0.86} eyes={t > 0.9 ? "half" : "open"} look={[t > 0.9 ? -3.4 : 3, 0.6]} mouth="smile" ll={w.ll} rl={w.rl} la={[-10, -20]} ra={[-24, -70]} hold={<path d="M-9 8 H11 V32 H-9Z" fill="#2f7a5c" stroke="#d9b779" strokeWidth="1.6" />} head={-4} /></Par>
    </Panggung>
  );
};
