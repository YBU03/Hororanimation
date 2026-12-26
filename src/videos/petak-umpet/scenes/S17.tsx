import React from "react";
import { Mbah, Par, osc, useShot } from "../../pasar-surup/kit";
import { API, Panggung } from "../../suara-bapak/cahaya";
import { BULAN, Kebun, Obor } from "../tokoh";

export const S17: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Panggung amb="#1e2444" bloom={0.38} from={[135, 250, 1.05]} to={[135, 238, 1.24]} sinar={[{ x: 60, y: 240, r: 220, c: API, i: 1, fl: 0.14 }, { x: 240, y: 170, r: 180, c: BULAN, i: 0.7 }]}>
      <Par d={0.7}><Kebun /></Par><Par><Mbah x={142} y={590} s={1.92} eyes="wide" noBlink brow="mad" talk={talk("Mbah Darmi")} look={[-1, 0]} head={-4 + osc(t, 1.6, 1.5)} /><Obor x={34} y={420} s={1.9} /></Par>
    </Panggung>
  );
};
