import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Pojok } from "../../warung-alas-1/tokoh";
import { Teko } from "../../warung-alas-2/tokoh";
import { Uang } from "../tokoh";

export const S07: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0.2, 1.2);
  return (
    <Panggung amb="#2a2024" bloom={0.36} from={[135, 262, 1.02]} to={[140, 286, 1.36]} sinar={[{ x: 90, y: 170, r: 270, c: BOHLAM, i: 0.95, fl: 0.05 }, { x: 150, y: 320, r: 130, c: "#ffd98a", i: 0.4 + k * 0.6 }]}>
      <Par d={0.6}><Pojok /></Par><Par><g filter="url(#sh)"><path d="M-60 300 H330 L380 470 H-110Z" fill="#8f6239" /><path d="M-110 470 H380 V600 H-110Z" fill="#5a3a24" /></g><path d="M-80 356 H350 M-96 412 H366" stroke="#0003" strokeWidth="2" /><Teko x={42} y={372} s={0.6} /><Uang x={156} y={376} s={1.25} n={16} /><g filter="url(#sh)">{[[224, 398], [238, 390]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={11} ry={6} fill="#c9a86a" />)}</g>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${92 + i * 38} ${404 + (i % 2) * 10} l5 -14 l3 14Z`} fill="#3a241a" />)}</Par>
    </Panggung>
  );
};
