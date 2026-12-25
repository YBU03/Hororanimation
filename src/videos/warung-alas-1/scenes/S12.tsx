import React from "react";
import { Par, ramp, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { BOHLAM, Bayangan, PUCAT, Pojok } from "../tokoh";

export const S12: React.FC = () => {
  const { t, talk } = useShot(); const v = talk("Pocong");
  return (
    <Panggung amb="#0b0f22" bloom={0.3} shake={v * 1.4} from={[135, 250, 1]} to={[135, 236, 1.16]} sinar={[{ x: 10, y: 330, r: 200, c: BOHLAM, i: 0.6, fl: 0.1 }, { x: 240, y: 150, r: 230, c: PUCAT, i: 0.4 }]}>
      <Par d={0.6}><Pojok /></Par><Par><Bayangan x={135} y={620} s={2.2} c="#12111a" mata={ramp(t, 0.1, 0.5)} /></Par>
    </Panggung>
  );
};
