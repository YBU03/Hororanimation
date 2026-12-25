import React from "react";
import { Par, ramp, useShot, walk } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Bagas, Karso } from "../../warung-alas-1/tokoh";
import { FAJAR, Jatuh } from "../tokoh";

export const S12: React.FC = () => {
  const { t, q } = useShot(); const w = walk(q, 1.1, 22); const k = ramp(t, 0, 2.3);
  return (
    <Panggung amb="#2e2634" bloom={0.6} from={[135, 262, 1.02]} to={[135, 250, 1.14]} sinar={[{ x: 135, y: 260, r: 230, c: FAJAR, i: 1 }, { x: 135, y: 420, r: 180, c: FAJAR, i: 0.7 }]}>
      <Par d={0.8}><rect x={-200} y={-200} width={680} height={900} fill="#f1cf9a" /><path d="M60 600 Q120 420 124 300 H146 Q150 420 210 600Z" fill="#fff0cf" /></Par><Par d={0.9}><g opacity={1 - ramp(t, 1.5, 2.25)}><Jatuh x={135} y={430 - k * 40} w={34} l={150} o={0.7} /><Karso back x={135} y={432 - k * 42 + w.bob} s={0.95 - k * 0.22} ll={w.ll} rl={w.rl} la={w.la} ra={w.ra} /></g></Par><Par><path fillRule="evenodd" d="M-300 -300 H600 V800 H-300Z M54 104 V452 H216 V104Z" fill="#3a2618" /><rect x={44} y={94} width={182} height={12} fill="#2f1c10" /></Par><Par d={1.2}><Bagas handuk={false} shadow={false} back x={60} y={570} s={1.2} head={5} /></Par>
    </Panggung>
  );
};
