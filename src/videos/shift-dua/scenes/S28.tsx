import React from "react";
import { Par, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { NEON, Pabrik, Sari } from "../tokoh";

export const S28: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Panggung amb="#36464a" bloom={0.32} from={[135, 250, 1.04]} to={[135, 244, 1.14]} sinar={[{ x: 120, y: 160, r: 270, c: NEON, i: 0.92 }]}>
      <Par d={0.7}><Pabrik jalan={0.7} /></Par><Par><Sari x={132} y={590} s={1.92} brow={t > 1.9 ? "sad" : "up"} talk={talk("Sari")} mouth="flat" look={[3, 0]} head={4} /></Par>
    </Panggung>
  );
};
