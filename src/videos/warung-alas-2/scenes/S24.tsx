import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Bangku, Pojok } from "../../warung-alas-1/tokoh";
import { BARA, Asap } from "../tokoh";

export const S24: React.FC = () => {
  const { t } = useShot(); const l = osc(t, 1.3, 1);
  return (
    <Panggung amb="#241c2a" bloom={0.32} from={[135, 262, 1.02]} to={[135, 268, 1.14]} sinar={[{ x: 100, y: 180, r: 260, c: BOHLAM, i: 0.9, fl: 0.12 }, { x: 280, y: 330, r: 200, c: BARA, i: 0.75, fl: 0.25 }]} depan={<Asap x={220} y={500} o={0.35} />}>
      <Par><Pojok /><Bangku x={60} y={410} w={70} /><Bangku x={222} y={410} w={64} /><Bangku x={214} y={444} w={56} /><Bagas handuk={false} x={136} y={462} s={1.18} eyes="wide" noBlink brow="sad" mouth="open" look={[l * 4, 2]} head={l * 9} la={[34, -40]} ra={[-34, -40]} /></Par>
    </Panggung>
  );
};
