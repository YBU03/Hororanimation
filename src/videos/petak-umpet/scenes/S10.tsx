import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, SENJA } from "../../warung-alas-1/tokoh";
import { Banyu, Bambu, Kebun } from "../tokoh";

export const S10: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Panggung amb="#80583f" bloom={0.38} from={[135, 250, 1.06]} to={[135, 242, 1.18]} sinar={[{ x: 220, y: 170, r: 280, c: SENJA, i: 0.95 }, { x: 90, y: 260, r: 190, c: BOHLAM, i: 0.9 }]}>
      <Par d={0.7}><Kebun senja={1} /></Par><Par><Banyu x={140} y={590} s={1.95} eyes="open" brow="up" mouth="smile" talk={talk("Banyu")} look={[-1, 0]} head={7 + osc(t, 0.9, 2)} /></Par><Par d={1.2}><Bambu x={26} w={44} c="#4a3a1c" seed="ngintip" dasar={560} /></Par>
    </Panggung>
  );
};
