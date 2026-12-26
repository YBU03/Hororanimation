import React from "react";
import { Easing } from "remotion";
import { Par, Tx, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, SENJA } from "../../warung-alas-1/tokoh";
import { Laras, Banyu, Kebun } from "../tokoh";

export const S08: React.FC = () => {
  const { t, line } = useShot(); const a = line(0).a + 0.35, b = line(0).a + 2.4; const T = (x: number, y: number, n: string, u: string, k: number) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k}) rotate(-3)`}><path filter="url(#cut)" d="M-44 -18 L43 -20 L45 17 L-42 19Z" fill="#efe5cb" /><Tx x={0} y={-1} s={16} w={900} c="#5a2418">{n}</Tx><Tx x={0} y={12} s={9.5} w={800} c="#5a2418">{u}</Tx></g>; const p = (z: number) => ramp(t, z, z + 0.28, 0, 1, Easing.out(Easing.back(2)));
  return (
    <Panggung amb="#8a6450" bloom={0.42} from={[135, 262, 1.02]} to={[135, 250, 1.12]} sinar={[{ x: 200, y: 190, r: 320, c: SENJA, i: 0.9 }, { x: 100, y: 330, r: 210, c: BOHLAM, i: 0.85 }]}>
      <Par d={0.8}><Kebun senja={1} /></Par><Par><Laras diri x={88} y={470} s={1.24} eyes="happy" mouth="smile" head={4} ra={[-34, -8]} /><Banyu diri x={190} y={474} s={0.98} eyes="open" mouth="smile" head={-6 + osc(t, 0.8, 3)} la={[40, 10]} look={[-2.6, -1.4]} />{T(84, 166, "Laras", "11 tahun", p(a))}{T(200, 222, "Banyu", "6 tahun", p(b))}</Par>
    </Panggung>
  );
};
