import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LAMPU, Ratna, Ruang } from "../tokoh";

export const S19: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Panggung amb="#2a221b" bloom={0.36} shake={0.3} from={[135, 246, 1.1]} to={[135, 236, 1.26]} sinar={[{ x: 150, y: 190, r: 210, c: LAMPU, i: 1 }, { x: 20, y: 320, r: 150, c: "#7a9ad8", i: 0.4 }]}>
      <Par d={0.7}><Ruang lemari={0.16} ayun={osc(t, 2.6, 3)} /></Par><Par><Ratna x={135} y={590} s={1.95} eyes="wide" brow="sad" mouth="sad" look={[osc(t, 1.6, 1), 0]} talk={talk("Ratna")} head={osc(t, 1.9, 2)} /></Par>
    </Panggung>
  );
};
