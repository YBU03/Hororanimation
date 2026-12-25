import React from "react";
import { Par, Sky, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BambuDepan, Dimas, KebunBambu, LAMPU, LanggarLuar, Raka, SENJA, SOSOK } from "../tokoh";

export const S05: React.FC = () => {
  const { t, q, line } = useShot(); const a = line(1).a; const h = t > a - 0.1; const e = ramp(t, a + 0.7, a + 1.1);
  return (
    <Panggung amb="#18203c" bloom={0.42} from={[135, 250, 1.02]} to={[135, 282, 1.22]} sinar={[{ x: 224, y: 206, r: 120, c: LAMPU, i: 0.8 }, { x: 132, y: 384, r: 130, c: "#a9d4ff", i: 1, fl: 0.06 }, { x: 20, y: 200, r: 200, c: SENJA, i: 0.7 - ramp(t, 0, 2.4) * 0.6 }]} depan={<BambuDepan />}>
      <Par d={0.1}><Sky m="dusk" /></Par><Par d={0.4}><LanggarLuar x={226} y={268} s={0.42} /></Par><KebunBambu gelap />
      <Par d={0.8}>{[0, 1].map((i) => <circle key={i} cx={150 + i * 13} cy={226} r={2.4} fill={SOSOK} opacity={e * (t % 1.7 < 0.1 ? 0 : 1)} />)}</Par>
      <Par><Dimas sampir x={92} y={446} s={0.98} eyes={h ? "happy" : "open"} mouth={h ? "open" : "smile"} look={[2, 4]} head={8 + (h ? osc(q, 0.4, 5) : 0)} ll={[34, -58]} rl={[-28, 52]} ra={[-30, -60]} hold={<rect x={-7} y={0} width={16} height={26} rx={2} fill="#1b1d24" stroke="#9fd0ff" strokeWidth="1.4" />} /><Raka x={180} y={448} s={0.98} eyes={h ? "happy" : "open"} mouth={h ? "open" : "smile"} look={[-3, 4]} head={-9 - (h ? osc(q, 0.37, 5) : 0)} ll={[34, -58]} rl={[-28, 52]} la={[30, 60]} /></Par>
    </Panggung>
  );
};
