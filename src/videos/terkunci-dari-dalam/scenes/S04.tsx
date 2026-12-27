import React from "react";
import { Easing } from "remotion";
import { Par, Tx, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { Ratna, Cucian, Papan } from "../tokoh";

export const S04: React.FC = () => {
  const { t, line } = useShot(); const k = ramp(t, line(0).a + 0.3, line(0).a + 0.6, 0, 1, Easing.out(Easing.back(2))); const w = 0.5 + 0.5 * Math.sin(t * 5);
  return (
    <Panggung amb="#3c4a5c" bloom={0.4} from={[135, 262, 1.02]} to={[135, 246, 1.13]} sinar={[{ x: 130, y: 230, r: 230, c: "#fff0d0", i: 0.85 }, { x: 20, y: 200, r: 190, c: "#ff4a3a", i: 0.25 + w * 0.35 }, { x: 250, y: 200, r: 190, c: "#4a7aff", i: 0.6 - w * 0.3 }]}>
      <Par d={0.8}><Cucian buka={0.94} motor={false} rak={false} /></Par><Par><Ratna x={122} y={502} s={1.42} eyes="open" brow="flat" mouth="flat" look={[1.5, 0]} head={-2} la={[8, 6]} ra={[-8, -6]} /><Papan x={204} y={150} k={k}><Tx x={0} y={-1} s={17} w={900} c="#5a4020">Ratna</Tx><Tx x={0} y={12} s={9.5} w={800} c="#5a4020">polisi</Tx></Papan></Par><Par d={1.25}><path d="M-60 452 L330 424 V446 L-60 474Z" fill="#f2c230" /><path d="M-60 456 L330 428 M-60 470 L330 442" stroke="#1d1712" strokeWidth="2.4" /></Par>
    </Panggung>
  );
};
