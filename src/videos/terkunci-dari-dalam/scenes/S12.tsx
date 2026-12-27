import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LAMPU, Ratna, Ruang } from "../tokoh";

export const S12: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Panggung amb="#30261c" bloom={0.36} from={[135, 250, 1.06]} to={[135, 236, 1.32]} sinar={[{ x: 150, y: 180, r: 220, c: LAMPU, i: 1 }, { x: 20, y: 330, r: 140, c: "#ff5a3a", i: 0.35 }]}>
      <Par d={0.7}><Ruang lemari={0.12} ayun={osc(t, 3.4, 2)} /></Par><Par><Ratna x={135} y={590} s={1.95} eyes="open" noBlink brow="mad" look={[0, 0]} talk={talk("Ratna")} mouth="flat" head={-3} /></Par>
    </Panggung>
  );
};
