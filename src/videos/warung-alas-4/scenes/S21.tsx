import React from "react";
import { Fog, Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung, Pohon } from "../../suara-bapak/cahaya";
import { ALAS, BOHLAM, Bangku, Hutan, PUCAT, Pocong, Warung } from "../../warung-alas-1/tokoh";
import { Ayu } from "../../warung-alas-2/tokoh";
import { Pemuda } from "../tokoh";

export const S21: React.FC = () => {
  const { t, line } = useShot(); const h = line(0).b - 0.5; const on = t > h && t < h + 0.12 ? 0.1 : 1; const n = t > h + 0.1;
  return (
    <Panggung amb="#101838" bloom={0.44} from={[135, 262, 1.14]} to={[135, 262, 0.86]} sinar={[{ x: 135, y: 240, r: 190, c: BOHLAM, i: on, fl: 0.06 }, { x: 135, y: 390, r: 180, c: n ? PUCAT : BOHLAM, i: 0.65 * on, sy: 0.6 }, { x: 60, y: 60, r: 330, c: ALAS, i: 0.45 }]} depan={<><Fog y={446} o={0.24} c="#7f8fc4" alas /><Par d={1.8}><g transform="translate(0 440) scale(1 2.4) translate(0 -440)"><Pohon x={-46} w={50} c="#04050a" seed="d1" /><Pohon x={318} w={54} c="#04050a" seed="d2" /></g></Par></>}>
      <Hutan jalan /><Par><Warung on={on} ayun={osc(t, 2.6, 5)} isi={<Pemuda pack={undefined} x={140} y={420} s={0.86} brow="sad" look={[n ? -3 : 3, 0]} eyes={n ? "wide" : "open"} />} /><Bangku x={135} y={410} w={216} />{n && <><Pocong x={48} y={462} s={0.78} seed="t1" head={-6} /><Ayu x={98} y={462} s={0.82} eyes="wide" senyum={1} /><Pocong x={214} y={462} s={0.78} seed="t2" head={6} /></>}</Par>
    </Panggung>
  );
};
