import React from "react";
import { Fog, Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { ALAS, BOHLAM, Bagas, Bangku, Hutan, Karso, PUCAT, Pembeli, Pocong, Warung } from "../tokoh";

export const S02: React.FC = () => {
  const { t, line } = useShot(); const m = line(1).a - 0.12; const n = t > m; const b = line(1).b - 0.42; const p = t > b; const g = t > b - 0.12 && t < b ? 0 : 1;
  if (!n) return (
    <Panggung amb="#b8ab8c" bloom={0.18} from={[135, 262, 1.04]} to={[135, 266, 1.1]} sinar={[{ x: 200, y: 60, r: 420, c: "#fff0c8", i: 0.9 }]}>
      <Hutan m="day" jalan /><Par><Warung on={0} isi={<Karso x={150} y={420} s={0.86} look={[-3, 1]} />} /><Bangku x={135} y={410} w={216} />{[[52, 0], [106, 1], [164, 2], [218, 3]].map(([x, v]) => <Pembeli key={v} v={v} back={v % 2 === 0} x={x} y={452} s={0.84} eyes="happy" mouth={v === 1 ? "open" : "smile"} head={osc(t, 1.4, 4, v * 0.3)} ll={[30, -52]} rl={[-26, 48]} ra={v === 3 ? [-120, -30] : [-10, -30]} />)}</Par>
    </Panggung>
  );
  return (
    <Panggung amb="#121a3a" bloom={0.42} shake={p ? 2.4 : 0} from={[135, 262, 1.04]} to={[135, 288, 1.36]} sinar={[{ x: 135, y: 236, r: 190, c: BOHLAM, i: 0.95 * g, fl: 0.08 }, { x: 135, y: 390, r: 190, c: p ? PUCAT : ALAS, i: (p ? 0.75 : 0.3) * g }]} depan={<Fog y={456} o={0.24} c="#7f8fc4" alas />}>
      <Hutan jalan /><Par><Warung on={g} isi={p ? undefined : <Bagas x={150} y={420} s={0.86} brow="sad" />} /><Bangku x={135} y={410} w={216} />{p && [52, 106, 164, 218].map((x, i) => <Pocong key={x} x={x} y={470} s={0.86} seed={"q" + i} head={[-8, 5, -4, 9][i]} />)}</Par>
    </Panggung>
  );
};
