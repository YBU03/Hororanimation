import React from "react";
import { Fog, Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Hutan, Warung } from "../tokoh";

export const S20: React.FC = () => {
  const { t } = useShot();
  return (
    <Panggung amb="#121a38" bloom={0.44} from={[135, 262, 1.16]} to={[135, 262, 1]} sinar={[{ x: 135, y: 226, r: 230, c: BOHLAM, i: 1, fl: 0.04 }, { x: 135, y: 400, r: 190, c: BOHLAM, i: 0.8, sy: 0.4 }]} depan={<Fog y={452} o={0.16} c="#7f8fc4" alas />}>
      <Hutan jalan /><Par><Warung isi={null} /><Bagas x={96} y={452} s={0.96} eyes="wide" noBlink brow="sad" mouth="open" look={[osc(t, 1.4, 4), 0]} head={osc(t, 1.4, 5)} la={[14, -30]} />{[[150, 440], [172, 452], [196, 442], [216, 456]].map(([x, y]) => <ellipse key={x} cx={x} cy={y} rx={9} ry={3.4} fill="#0a0c18" opacity=".55" />)}</Par>
    </Panggung>
  );
};
