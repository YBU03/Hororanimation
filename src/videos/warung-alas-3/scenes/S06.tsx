import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Bangku, Pojok } from "../../warung-alas-1/tokoh";
import { Asap, Besar, Teko } from "../../warung-alas-2/tokoh";
import { Genderuwo, Tangan } from "../tokoh";

export const S06: React.FC = () => {
  const { t, line } = useShot(); const b = line(1).a - 0.15; const k = ramp(t, 0.1, 0.7);
  if (t < b) return (
    <Panggung amb="#241816" bloom={0.32} from={[135, 240, 1.04]} to={[135, 230, 1.14]} sinar={[{ x: 60, y: 140, r: 250, c: BOHLAM, i: 0.95 }, { x: 240, y: 290, r: 170, c: BOHLAM, i: 0.7 }]}>
      <Par d={0.6}><Pojok /></Par><Par><Genderuwo x={135} y={540} s={1.75} talk={k} look={[0, 2]} r={-k * 5} /><g transform={`translate(${250 - k * 19} ${440 - k * 105}) rotate(${-10 - k * 30}) scale(-1 1)`}><Teko x={0} y={0} s={0.75} /></g><Tangan x={262 - k * 14} y={436 - k * 92} s={1.1} r={-24} />{k > 0.9 && <path d={`M136 330 q-5 8 -4 ${22 + osc(t, 0.2, 3)}`} stroke="#2a1408" strokeWidth="6" fill="none" strokeLinecap="round" />}</Par>
    </Panggung>
  );
  return (
    <Panggung amb="#241c26" bloom={0.34} from={[135, 262, 1.02]} to={[135, 262, 1.1]} sinar={[{ x: 110, y: 170, r: 280, c: BOHLAM, i: 0.95, fl: 0.06 }, { x: 290, y: 260, r: 150, c: "#8ea4d8", i: 0.6 }, { x: 160, y: 430, r: 170, c: BOHLAM, i: 0.8, sy: 0.6 }]} depan={<Asap x={190} y={440} o={0.3 * (1 - ramp(t, b, b + 1.6))} />}>
      <Par><Pojok />{[122, 180, 238].map((x, i) => <g key={x} transform={`rotate(${[-5, 3, 7][i]} ${x} 402)`}><Bangku x={x} y={404} w={62} /></g>)}<g opacity={1 - ramp(t, b, b + 0.7)} filter="url(#blurS)"><Besar x={180} y={330} s={0.8} mata={0} /></g>{[[120, 452], [164, 466], [212, 450]].map(([x, y]) => <path key={x} d={`M${x - 14} ${y} q14 -9 28 0 q-2 8 -14 8 q-12 0 -14 -8Z M${x - 13} ${y - 5} l-3 -5 M${x} ${y - 8} v-6 M${x + 13} ${y - 5} l3 -5`} fill="#2a1a12" stroke="#2a1a12" strokeWidth="3" />)}<Bagas handuk={false} x={42} y={452} s={1.08} eyes="wide" noBlink brow="sad" look={[4, 0]} mouth="open" /></Par>
    </Panggung>
  );
};
