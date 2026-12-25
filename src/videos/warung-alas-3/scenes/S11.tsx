import React from "react";
import { Par, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Pojok } from "../../warung-alas-1/tokoh";
import { Hp, Uang } from "../tokoh";

export const S11: React.FC = () => {
  const { t } = useShot(); const v = Math.floor(t * 1.6) % 2 === 0; const g = v ? Math.sin(t * 90) * 2.4 : 0;
  return (
    <Panggung amb="#1c1a2c" bloom={0.42} from={[135, 280, 1.1]} to={[135, 300, 1.4]} sinar={[{ x: 50, y: 180, r: 240, c: BOHLAM, i: 0.75 }, { x: 150, y: 330, r: 140, c: "#cfe0ff", i: v ? 0.95 : 0.6 }]}>
      <Par d={0.6}><Pojok /></Par><Par><path d="M-110 270 H380 V700 H-110Z" fill="#8f6239" /><path d="M-80 326 H350 M-96 400 H366" stroke="#0003" strokeWidth="2" /><Uang x={52} y={330} s={0.95} n={16} /><Hp x={152 + g} y={322} s={1.35} r={14 + g} />{v && [0, 1].map((i) => <path key={i} d={`M${200 + i * 12} 296 q10 22 2 46 M${104 - i * 12} 300 q-10 22 -4 42`} stroke="#fff" strokeWidth="2.4" fill="none" opacity={0.7 - i * 0.3} />)}</Par>
    </Panggung>
  );
};
