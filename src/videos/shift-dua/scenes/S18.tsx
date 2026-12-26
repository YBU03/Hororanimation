import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { NEON, Pabrik, PakHadi } from "../tokoh";

export const S18: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Panggung amb="#2c3a3e" bloom={0.32} shake={0.6} from={[135, 250, 1.06]} to={[135, 242, 1.22]} sinar={[{ x: 110, y: 160, r: 260, c: NEON, i: 0.9, fl: 0.14 }]}>
      <Par d={0.7}><Pabrik jalan={0.6} /></Par><Par><PakHadi x={135} y={590} s={1.95} eyes="wide" noBlink brow="sad" mouth="open" talk={talk("Pak Hadi")} look={[-3, 0]} head={-5 + osc(t, 0.3, 0.6)} /></Par>
    </Panggung>
  );
};
