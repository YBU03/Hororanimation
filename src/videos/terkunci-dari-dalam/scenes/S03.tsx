import React from "react";
import { Easing } from "remotion";
import { Par, Tx, osc, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { TKP, Yoga, Cucian, Papan } from "../tokoh";

export const S03: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).a + 0.3, line(0).a + 0.6, 0, 1, Easing.out(Easing.back(2)));
  return (
    <Panggung amb="#5a7078" bloom={0.36} from={[135, 262, 1.02]} to={[135, 250, 1.12]} sinar={[{ x: 110, y: 240, r: 260, c: "#fff0d0", i: 0.95 }, { x: 230, y: 330, r: 180, c: TKP, i: 0.7 }]}>
      <Par d={0.8}><Cucian buka={0.94} busa={1} rak={false} /></Par><Par><Yoga x={156} y={500} s={1.42} eyes="open" brow="up" mouth="smile" look={[0, 0]} head={osc(t, 1.6, 2)} la={[-14, -60]} ra={[12, 30]} /><Papan x={76} y={146} k={k}><Tx x={0} y={-1} s={17} w={900} c="#1f5f68">Yoga</Tx><Tx x={0} y={12} s={9.5} w={800} c="#1f5f68">19 tahun, karyawan</Tx></Papan></Par>
    </Panggung>
  );
};
