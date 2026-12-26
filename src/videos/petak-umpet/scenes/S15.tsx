import React from "react";
import { Fog, Ibu, Par, osc, useShot, walk } from "../../pasar-surup/kit";
import { API, Panggung } from "../../suara-bapak/cahaya";
import { Pembeli } from "../../warung-alas-1/tokoh";
import { Kebun, Obor, Panci } from "../tokoh";

export const S15: React.FC = () => {
  const { t, q } = useShot(); const w = walk(q, 0.9, 10); const P = (o: number) => Math.max(0, osc(t, 0.42, 1, o));
  return (
    <Panggung amb="#1a2140" bloom={0.44} shake={0.8} from={[120, 262, 1.02]} to={[150, 262, 1.14]} sinar={[{ x: 30, y: 300, r: 150, c: API, i: 0.95, fl: 0.16 }, { x: 246, y: 300, r: 150, c: API, i: 0.95, fl: 0.2 }, { x: 140, y: 380, r: 160, c: API, i: 0.5, fl: 0.1 }]} depan={<Fog y={450} o={0.25} c="#8ea0d8" alas />}>
      <Par d={0.8}><Kebun /></Par><Par><Pembeli v={0} x={42} y={452} s={1.06} mouth="open" brow="sad" ll={w.ll} rl={w.rl} /><Obor x={14} y={352} s={1.1} /><Pembeli v={2} x={232} y={450} s={1.06} mouth="open" brow="sad" ll={w.rl} rl={w.ll} /><Obor x={262} y={350} s={1.1} /><Ibu x={136} y={474} s={1.14} brow="sad" mouth="open" look={[osc(t, 1.4, 3), 0]} la={[-30, -90]} ra={[30, 90]} /><Panci x={136} y={398} s={1.05} pukul={P(0)} /><Panci x={52} y={402} s={0.8} pukul={P(0.5)} /><Panci x={222} y={400} s={0.8} pukul={P(0.3)} /></Par>
    </Panggung>
  );
};
