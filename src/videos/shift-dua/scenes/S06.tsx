import React from "react";
import { Fog, Par, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { DINGIN, Gang, Wati } from "../tokoh";

export const S06: React.FC = () => {
  const { t, talk } = useShot();
  return (
    <Panggung amb="#161e38" bloom={0.36} from={[135, 250, 1.06]} to={[135, 232, 1.42]} sinar={[{ x: 135, y: 220, r: 220, c: DINGIN, i: 0.95, fl: 0.04 }, { x: 0, y: 420, r: 160, c: "#ffe9b0", i: 0.4 }]} depan={<Fog y={440} o={0.35} c="#8ea0d8" alas />}>
      <Par d={0.6}><Gang /></Par><Par><Wati pucat x={135} y={590} s={1.95} eyes="open" mouth="flat" talk={talk("Wati") * 0.45} look={[0, 0]} head={0} />{[0, 1, 2].map((i) => { const k = (t * 0.45 + i / 3) % 1; return <ellipse key={i} cx={135 + k * 34} cy={296 - k * 22} rx={5 + k * 18} ry={4 + k * 11} fill="#dfeaff" opacity={0.28 * Math.sin(k * Math.PI)} filter="url(#blurS)" />; })}</Par>
    </Panggung>
  );
};
