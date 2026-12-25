import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Pojok } from "../../warung-alas-1/tokoh";
import { Uang } from "../tokoh";

export const S10: React.FC = () => {
  const { t } = useShot(); const k = ramp(t, 0.1, 0.8); const p = ramp(t, 1.1, 1.8);
  return (
    <Panggung amb="#2a2024" bloom={0.34} from={[135, 300, 1.16]} to={[145, 300, 1.22]} sinar={[{ x: 90, y: 190, r: 270, c: BOHLAM, i: 1 }, { x: 190, y: 360, r: 190, c: "#ffd98a", i: 0.95 }]}>
      <Par d={0.6}><Pojok /></Par><Par><path d="M-110 280 H380 V700 H-110Z" fill="#8f6239" /><path d="M-80 330 H350 M-96 392 H366" stroke="#0003" strokeWidth="2" /><Uang x={92} y={350} s={1.15} n={16} />{[[192, 356], [214, 350]].map(([x, y], i) => <g key={x} transform={`translate(${p * 60} ${p * 90})`}><ellipse cx={x} cy={y} rx={13} ry={7} fill="#c9a86a" filter="url(#sh)" /><ellipse cx={x} cy={y - 1.5} rx={9} ry={4.4} fill="none" stroke="#8a6a34" strokeWidth={1 + i * 0.2} /></g>)}
        <g transform={`translate(${300 - k * 84 + p * 60} ${470 - k * 90 + p * 90}) rotate(-32)`} filter="url(#cut)"><path d="M-22 30 L-28 300 H32 L24 30Z" fill="#9c4438" /><path d="M-20 34 Q-28 2 -14 -14 L-10 -30 Q-4 -36 -1 -28 L2 -34 Q8 -38 11 -28 L13 -22 Q20 -22 20 -10 Q28 14 20 34Z" fill="#ad7449" /></g></Par>
    </Panggung>
  );
};
