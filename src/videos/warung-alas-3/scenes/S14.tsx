import React from "react";
import { Par, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bagas, Pojok } from "../../warung-alas-1/tokoh";

export const S14: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Panggung amb="#141220" bloom={0.32} from={[135, 246, 1.5]} to={[135, 250, 1.72]} sinar={[{ x: 40, y: 240, r: 190, c: BOHLAM, i: 0.65, fl: 0.12 }, { x: 135, y: 400, r: 190, c: "#ffd98a", i: 0.85 }]}>
      <Par d={0.6}><Pojok /></Par><Par><Bagas handuk={false} x={135} y={604} s={2.2} eyes="half" noBlink brow="sad" mouth="flat" talk={talk("Bagas")} look={[t > 0.9 ? 3 : -3, 1]} head={-3} /></Par>
    </Panggung>
  );
};
