import React from "react";
import { Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { SENJA } from "../../warung-alas-1/tokoh";
import { Jalan } from "../../angkot-terakhir/tokoh";
import { DINGIN, Sari } from "../tokoh";

export const S05: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Panggung amb="#33283c" bloom={0.32} from={[135, 246, 1.06]} to={[135, 240, 1.16]} sinar={[{ x: 30, y: 190, r: 260, c: SENJA, i: 0.9 }, { x: 240, y: 260, r: 170, c: DINGIN, i: 0.6 }]}>
      <Jalan senja={1} /><Par><Sari x={132} y={590} s={1.95} brow="up" mouth="flat" talk={talk("Sari")} look={[3.4, 0]} head={5 + osc(t, 2, 1)} /></Par>
    </Panggung>
  );
};
