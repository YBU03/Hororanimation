import React from "react";
import { Par, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Lampu, Pojok, SENJA } from "../../warung-alas-1/tokoh";
import { BagasTua } from "../tokoh";

export const S18: React.FC = () => {
  const { t, line } = useShot(); const h = line(0).a + 1.15; const n = t > h; const k = ramp(t, h, h + 0.5);
  return (
    <Panggung amb="#33222a" bloom={0.34} shake={n && t < h + 0.2 ? 4 : 0} from={[135, 256, 1.02]} to={[135, 240, 1.24]} sinar={[{ x: 200, y: 150, r: 260, c: BOHLAM, i: 0.6 + k * 0.4, fl: 0.06 }, { x: 10, y: 260, r: 200, c: SENJA, i: 0.6 }]}>
      <Par d={0.7}><Pojok /></Par><Par><Lampu x={214} y={150} s={1.5} tali={90} r={osc(t, 1.9, 4)} />{n ? <BagasTua x={128} y={590} s={1.95} eyes="half" noBlink brow="flat" look={[0, 0.5]} head={6 - k * 8} /> : <BagasTua back x={128} y={590} s={1.95} head={-3} />}</Par>
    </Panggung>
  );
};
