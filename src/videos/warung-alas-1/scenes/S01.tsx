import React from "react";
import { Fog, Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung, Pohon } from "../../suara-bapak/cahaya";
import { ALAS, BOHLAM, Bagas, Bangku, Hutan, Warung } from "../tokoh";

export const S01: React.FC = () => {
  const { t, q } = useShot(); const ay = osc(q, 2.6, 5); const g = t > 3.3 && Math.floor(t * 13) % 4 === 0 ? 0.35 : 1;
  return (
    <Panggung amb="#101838" bloom={0.44} from={[135, 262, 0.62]} to={[135, 262, 1.08]} ease={(n) => 1 - (1 - n) ** 2} sinar={[{ x: 135 + ay, y: 240, r: 190, c: BOHLAM, i: g, fl: 0.06 }, { x: 135, y: 390, r: 170, c: BOHLAM, i: 0.6 * g, sy: 0.35 }, { x: 60, y: 60, r: 330, c: ALAS, i: 0.45 }]} depan={<><Fog y={436} o={0.26} c="#7f8fc4" alas /><Par d={1.8}><g transform="translate(0 440) scale(1 2.4) translate(0 -440)"><Pohon x={-30} w={60} c="#04050a" seed="d1" /><Pohon x={304} w={64} c="#04050a" seed="d2" /></g></Par></>}>
      <Hutan jalan /><Par><Warung on={g} ayun={ay} isi={<Bagas x={150} y={420} s={0.86} look={[-3, 0]} />} /><Bangku x={88} y={402} /></Par>
    </Panggung>
  );
};
