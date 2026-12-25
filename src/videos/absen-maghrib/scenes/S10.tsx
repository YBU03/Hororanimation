import React from "react";
import { Fog, Par, Sky, osc, ramp, useShot, walk } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Bambu, Dimas, KebunBambu, LAMPU, LanggarLuar, NILA } from "../tokoh";

export const S10: React.FC = () => {
  const { t, q, line } = useShot(); const c = line(0).a + 1.45; const w = walk(q, 2.4, 46);
  if (t < c) return (
    <Panggung amb="#121a38" bloom={0.4} shake={3} from={[118, 262, 1.04]} to={[158, 262, 1.14]} sinar={[{ x: 250, y: 300, r: 210, c: LAMPU, i: 0.95, fl: 0.1 }, { x: 60, y: 120, r: 240, c: NILA, i: 0.75 }]} depan={<><Fog y={440} o={0.24} c="#7f8fc4" alas /><Par d={2}><Bambu x={330 - t * 330} w={42} c="#04060a" seed="rz" /></Par></>}>
      <Par d={0.1}><Sky m="night" /></Par><KebunBambu gelap /><Par d={0.9}><LanggarLuar x={252} y={376} s={0.7} /></Par><Par><Dimas sampir x={64 + t * 56} y={446 + w.bob * 2} s={1.05} lean={11} eyes="wide" noBlink brow="sad" mouth="open" look={[3.6, 0]} ll={w.ll} rl={w.rl} la={[w.la[0], -70]} ra={[w.ra[0], -70]} /></Par>
    </Panggung>
  );
  const k = ramp(t, c, c + 0.5);
  return (
    <Panggung amb="#0b0f20" bloom={0.36} from={[135, 246, 1]} to={[135, 234, 1.08]} sinar={[{ x: 135, y: 232, r: 150, c: LAMPU, i: 1, fl: 0.12, sy: 0.5 }]} depan={<><rect x={-20} y={-20} width={310} height={210} fill="#0a0b12" /><rect x={-20} y={284} width={310} height={230} fill="#0a0b12" /><path d="M-20 190 H290 M-20 284 H290" stroke="#5f4a30" strokeWidth="7" /></>}>
      <Par><rect x={-100} y={-100} width={500} height={700} fill="#1b2340" /><Dimas x={135} y={236 + 174 * 2.9 + (1 - k) * 60} s={2.9} eyes="wide" noBlink brow="sad" look={[osc(t, 0.9, 1.5), 0.6]} /></Par>
    </Panggung>
  );
};
