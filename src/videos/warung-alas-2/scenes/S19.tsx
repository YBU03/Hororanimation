import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Pojok } from "../../warung-alas-1/tokoh";
import { AYU, Ayu } from "../tokoh";

export const S19: React.FC = () => {
  const { t, talk, line } = useShot(); const v = talk("Perempuan"); const b = line(0).a + 1.3;
  return (
    <Panggung amb="#0f0e22" bloom={0.32} from={[135, 240, 1.06]} to={[148, 226, 1.3]} sinar={[{ x: 20, y: 280, r: 210, c: BOHLAM, i: 0.7, fl: 0.12 }, { x: 206, y: 190, r: 190, c: AYU, i: 0.85 }]}>
      <Par d={0.6}><Pojok /></Par><Par><Ayu x={194} y={590} s={2} eyes={t > b ? "wide" : "half"} look={[-3.4, 0.6]} talk={v} senyum={0.9} head={-13} gelap={0.12} /></Par><Par d={1.2}><Bagas x={70} y={640} s={2} eyes="wide" noBlink brow="sad" mouth="flat" look={[t > b ? 2.4 : 0, 3]} head={-6 + osc(t, 0.14, 0.8)} /></Par>
    </Panggung>
  );
};
