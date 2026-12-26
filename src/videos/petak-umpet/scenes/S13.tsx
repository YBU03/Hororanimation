import React from "react";
import { Ibu, Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM } from "../../warung-alas-1/tokoh";
import { Laras, Teras } from "../tokoh";

export const S13: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Panggung amb="#4a3230" bloom={0.42} from={[130, 262, 1.04]} to={[110, 246, 1.24]} sinar={[{ x: 90, y: 230, r: 200, c: BOHLAM, i: 1 }, { x: 210, y: 210, r: 120, c: BOHLAM, i: 0.6 }]}>
      <Par><Teras buka={1} /><Ibu x={98} y={452} s={1.3} brow="up" talk={talk("Ibu")} look={[1.6, 1.4]} head={5} /></Par><Par d={1.2}><Laras back x={214} y={590} s={1.34} head={-4 + osc(t, 0.35, 1)} /></Par>
    </Panggung>
  );
};
