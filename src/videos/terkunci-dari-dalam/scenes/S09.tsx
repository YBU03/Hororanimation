import React from "react";
import { Par, useShot } from "../../pasar-surup/kit";
import { Panggung } from "../../suara-bapak/cahaya";
import { LAMPU, Yoga, Ruang } from "../tokoh";

export const S09: React.FC = () => {
  const { talk } = useShot();
  return (
    <Panggung amb="#3a2f22" bloom={0.36} from={[135, 246, 1.06]} to={[135, 242, 1.12]} sinar={[{ x: 120, y: 190, r: 220, c: LAMPU, i: 1 }]}>
      <Par d={0.7}><Ruang lemari={0.12} /></Par><Par><Yoga x={135} y={590} s={1.95} eyes="half" look={[-1, 2.4]} brow="sad" mouth="flat" talk={talk("Yoga")} head={3} /></Par>
    </Panggung>
  );
};
