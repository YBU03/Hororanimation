import React from "react";
import { Fog, Par, Sky, osc, useShot, walk } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Dimas, KebunBambu, LAMPU, NILA, SOSOK, Sosok } from "../tokoh";

export const S13: React.FC = () => {
  const { t, q, line } = useShot(); const c = line(1).a - 0.15; const w = walk(q, 2.6, 48);
  if (t < c) return (
    <Panggung amb="#10172f" bloom={0.36} shake={4} from={[150, 262, 1.06]} to={[110, 262, 1.14]} sinar={[{ x: 60, y: 110, r: 260, c: NILA, i: 0.85 }, { x: 226, y: 330, r: 130, c: SOSOK, i: 0.75, fl: 0.2 }]} depan={<Fog y={440} o={0.26} c="#7f8fc4" alas />}>
      <Par d={0.1}><Sky m="night" /><circle cx={62} cy={104} r={20} fill="#dfe6ff" /></Par><KebunBambu gelap /><Par d={0.8}><Sosok x={222} y={398} s={0.52} senyum={0.8} head={12} ra={[-150, -20]} /></Par><Par><Dimas sampir flip x={176 - t * 60} y={446 + w.bob * 2} s={1.05} lean={12} eyes="wide" noBlink brow="sad" mouth="open" look={[-2, 0]} ll={w.ll} rl={w.rl} la={[w.la[0], -70]} ra={[w.ra[0], -70]} /></Par>
    </Panggung>
  );
  const u = t - c; const r = u > 0.35 && u < 1.2 ? osc(u, 0.16, 11) : 0;
  return (
    <Panggung amb="#121932" bloom={0.36} shake={r ? 1.6 : 0} from={[135, 252, 1.2]} to={[150, 256, 1.5]} sinar={[{ x: 40, y: 140, r: 260, c: "#a9bcff", i: 0.85 }, { x: 150, y: 420, r: 130, c: LAMPU, i: 0.75, sy: 0.4 }]}>
      <Par><rect x={-100} y={-100} width={470} height={760} fill="#6f6a72" /><g filter="url(#sh)"><rect x={56} y={-60} width={170} height={480} fill="#4a301e" /><rect x={70} y={-46} width={142} height={464} fill="#7a4f30" /></g><path d="M86 0 H196 V190 H86Z M86 318 H196 V400 H86Z" fill="#0002" /><rect x={70} y={416} width={142} height={5} fill="#ffc46a" /><g transform="translate(180 262)" filter="url(#sh)"><rect x={-9} y={-22} width={18} height={46} rx={3} fill="#8a6a2c" /><g transform={`rotate(${r})`}><rect x={-34} y={-4} width={38} height={9} rx={4} fill="#e0b352" /><circle r={7} fill="#c9993c" /></g></g><g transform={`translate(${152} ${270 + r * 0.3}) rotate(${64 + r})`}><path d="M-12 24 L-14 190 H20 L18 24Z" fill="#e4e2d2" /><path d="M-13 28 Q-18 -4 0 -10 Q20 -6 19 28Z" fill="#b57d50" /><path d="M-7 -6 V10 M1 -9 V9 M9 -7 V9" stroke="#0004" strokeWidth="1.4" /></g></Par>
    </Panggung>
  );
};
