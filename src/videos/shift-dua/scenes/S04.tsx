import React from "react";
import { Fog, Par, osc, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { SENJA } from "../../warung-alas-1/tokoh";
import { DINGIN, Gang, Wati } from "../tokoh";

export const S04: React.FC = () => {
  const { t } = useShot();
  return (
    <Panggung amb="#1c2444" bloom={0.4} from={[135, 262, 1.02]} to={[132, 270, 1.34]} sinar={[{ x: 60, y: 420, r: 200, c: "#ffe9b0", i: 0.75 }, { x: 135, y: 230, r: 150, c: DINGIN, i: 0.75, fl: 0.05 }, { x: 40, y: 60, r: 180, c: SENJA, i: 0.45 }]} depan={<Fog y={410} o={0.32} c="#8ea0d8" alas />}>
      <Par><Gang bendera={1} /></Par><Par><Wati pucat x={132} y={402} s={0.98} la={[2, 2]} ra={[-2, -2]} eyes="open" head={0} opacity={0.98} look={[0, 0.6 + osc(t, 9, 0.2)]} /></Par>
    </Panggung>
  );
};
